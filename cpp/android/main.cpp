// Android: the window, the fingers, the sound and the files. Native code from here down; Java only answers a few questions
// that Android cannot answer in C++ (reading pictures, the internet, vibration).
#include <EGL/egl.h>
#include <aaudio/AAudio.h>
#include <android/asset_manager.h>
#include <android/bitmap.h>
#include <android/log.h>
#include <android/native_window.h>
#include <android_native_app_glue.h>
#include <dlfcn.h>
#include <jni.h>
#include <sys/resource.h>
#include <cstdarg>
#include <cstring>
#include <ctime>
#include <fstream>
#include "../ui.h"

static android_app* app; static JavaVM* vm; static jclass java; static jmethodID jDecode, jHttp, jBuzz, jFail; static std::string folder; static struct { float l, t, r, b; bool fresh; } hole;
struct Env { // the way from any thread into Java
  JNIEnv* e = nullptr; bool mine = false; Env() { if (vm->GetEnv((void**)&e, JNI_VERSION_1_6) != JNI_OK) { vm->AttachCurrentThread(&e, nullptr); mine = true; } } ~Env() { if (mine) vm->DetachCurrentThread(); } JNIEnv* operator->() { return e; }
};
static JNIEnv* env() { thread_local Env e; return e.e; }

namespace platform {
std::vector<uint8_t> asset(const std::string& path) {
  AAsset* a = AAssetManager_open(app->activity->assetManager, path.c_str(), AASSET_MODE_STREAMING); if (!a) { log("missing file: %s", path.c_str()); return {}; }
  std::vector<uint8_t> b((size_t)AAsset_getLength64(a)); size_t at = 0; while (at < b.size()) { int n = AAsset_read(a, b.data() + at, b.size() - at); if (n <= 0) break; at += n; } AAsset_close(a); b.resize(at); return b;
}
bool decode(const uint8_t* data, size_t size, int most, Image& out) {
  JNIEnv* e = env(); jobject buffer = e->NewDirectByteBuffer((void*)data, (jlong)size), bitmap = e->CallStaticObjectMethod(java, jDecode, buffer, most); bool ok = false; if (e->ExceptionCheck()) { e->ExceptionClear(); bitmap = nullptr; } void* px; AndroidBitmapInfo info;
  if (bitmap && AndroidBitmap_getInfo(e, bitmap, &info) == 0 && AndroidBitmap_lockPixels(e, bitmap, &px) == 0) { out.w = info.width; out.h = info.height; out.px.resize((size_t)out.w * out.h * 4); for (int y = 0; y < out.h; y++) std::memcpy(&out.px[(size_t)y * out.w * 4], (uint8_t*)px + (size_t)y * info.stride, (size_t)out.w * 4); AndroidBitmap_unlockPixels(e, bitmap); ok = true; }
  if (bitmap) { e->CallVoidMethod(bitmap, e->GetMethodID(e->GetObjectClass(bitmap), "recycle", "()V")); e->DeleteLocalRef(bitmap); } e->DeleteLocalRef(buffer); return ok;
}
int http(const std::string& url, std::vector<uint8_t>& out) {
  JNIEnv* e = env(); jstring u = e->NewStringUTF(url.c_str()); jintArray code = e->NewIntArray(1); auto r = (jbyteArray)e->CallStaticObjectMethod(java, jHttp, u, code); if (e->ExceptionCheck()) { e->ExceptionClear(); r = nullptr; } jint c = 0; e->GetIntArrayRegion(code, 0, 1, &c); out.clear();
  if (r) { out.resize(e->GetArrayLength(r)); e->GetByteArrayRegion(r, 0, (jsize)out.size(), (jbyte*)out.data()); e->DeleteLocalRef(r); } e->DeleteLocalRef(u); e->DeleteLocalRef(code); return c;
}
std::string saved(const std::string& name) { std::ifstream f(folder + "/" + name, std::ios::binary); return {std::istreambuf_iterator<char>(f), {}}; }
void save(const std::string& name, const std::string& text) { std::ofstream(folder + "/" + name, std::ios::binary) << text; }
double now() { timespec t; clock_gettime(CLOCK_MONOTONIC, &t); static const time_t t0 = t.tv_sec; return double(t.tv_sec - t0) + t.tv_nsec * 1e-9; }
void log(const char* f, ...) { va_list a; va_start(a, f); __android_log_vprint(ANDROID_LOG_INFO, "Solarsys", f, a); va_end(a); }
void buzz(int ms) { env()->CallStaticVoidMethod(java, jBuzz, ms); }
}
extern "C" JNIEXPORT void JNICALL Java_io_github_abdelmalekramoul_solarsys_MainActivity_hole(JNIEnv*, jclass, jint l, jint t, jint r, jint b) { hole = {(float)l, (float)t, (float)r, (float)b, true}; }

// ---- sound -------------------------------------------------------------------------------------------------------------

struct Speaker {
  AAudioStream* s = nullptr; Sound* sound = nullptr; std::atomic<bool> lost{false};
  void open(Sound& q) {
    sound = &q; lost = false; AAudioStreamBuilder* b; if (AAudio_createStreamBuilder(&b) != AAUDIO_OK) return; AAudioStreamBuilder_setFormat(b, AAUDIO_FORMAT_PCM_FLOAT); AAudioStreamBuilder_setChannelCount(b, 2); AAudioStreamBuilder_setPerformanceMode(b, AAUDIO_PERFORMANCE_MODE_NONE);
    AAudioStreamBuilder_setDataCallback(b, [](AAudioStream* a, void* me, void* out, int32_t n) -> aaudio_data_callback_result_t { ((Speaker*)me)->sound->fill((float*)out, n, AAudioStream_getSampleRate(a)); return AAUDIO_CALLBACK_RESULT_CONTINUE; }, this);
    AAudioStreamBuilder_setErrorCallback(b, [](AAudioStream*, void* me, aaudio_result_t) { ((Speaker*)me)->lost = true; }, this); // for example when headphones are pulled out
    if (AAudioStreamBuilder_openStream(b, &s) != AAUDIO_OK) s = nullptr; AAudioStreamBuilder_delete(b); if (s) AAudioStream_requestStart(s);
  }
  void close() { if (s) { AAudioStream_requestStop(s); AAudioStream_close(s); s = nullptr; } }
};

// ---- the window ------------------------------------------------------------------------------------------------------------

struct Screen {
  EGLDisplay d = EGL_NO_DISPLAY; EGLConfig config; EGLContext c = EGL_NO_CONTEXT; EGLSurface s = EGL_NO_SURFACE; int w = 0, h = 0;
  bool open(ANativeWindow* win, bool& fresh) { // fresh: the graphics have to be built
    fresh = false; if (d == EGL_NO_DISPLAY) { d = eglGetDisplay(EGL_DEFAULT_DISPLAY); eglInitialize(d, nullptr, nullptr); const EGLint want[] = {EGL_RENDERABLE_TYPE, EGL_OPENGL_ES3_BIT_KHR, EGL_SURFACE_TYPE, EGL_WINDOW_BIT, EGL_RED_SIZE, 8, EGL_GREEN_SIZE, 8, EGL_BLUE_SIZE, 8, EGL_NONE}; EGLint n = 0; if (!eglChooseConfig(d, want, &config, 1, &n) || !n) return false; }
    s = eglCreateWindowSurface(d, config, win, nullptr); if (s == EGL_NO_SURFACE) return false; if (c == EGL_NO_CONTEXT) make(fresh); if (!eglMakeCurrent(d, s, s, c)) { eglDestroyContext(d, c); make(fresh); if (!eglMakeCurrent(d, s, s, c)) return false; } eglSwapInterval(d, 1); size(); return true;
  }
  void make(bool& fresh) { const EGLint a[] = {EGL_CONTEXT_CLIENT_VERSION, 3, EGL_NONE}; c = eglCreateContext(d, config, EGL_NO_CONTEXT, a); fresh = true; }
  void size() { eglQuerySurface(d, s, EGL_WIDTH, &w); eglQuerySurface(d, s, EGL_HEIGHT, &h); }
  void close() { if (s != EGL_NO_SURFACE) { eglMakeCurrent(d, EGL_NO_SURFACE, EGL_NO_SURFACE, EGL_NO_CONTEXT); eglDestroySurface(d, s); s = EGL_NO_SURFACE; } }
};
static struct State { Game* game = nullptr; Ui* ui = nullptr; Screen screen; Speaker speaker; bool active = false, focus = false, built = false; int rate = -1; double lastFrame = 0; } S;

static void running(bool on) { platform::save("running.txt", on ? "1" : "0"); } // still there at the next start? Then the phone stopped the game
static void frameRate() { int r = S.game->settings.rate; if (r == S.rate || !app->window) return; S.rate = r; if (auto f = (int32_t (*)(ANativeWindow*, float, int8_t))dlsym(RTLD_DEFAULT, "ANativeWindow_setFrameRate")) f(app->window, (float)r, 0); }
static void fail(const std::string& t) { JNIEnv* e = env(); jstring s = e->NewStringUTF(t.c_str()); e->CallStaticVoidMethod(java, jFail, s); e->DeleteLocalRef(s); }
static void openWindow() {
  bool fresh; if (!S.screen.open(app->window, fresh)) { fail("The graphics chip could not be started (OpenGL ES 3.0 is needed)."); return; } S.rate = -1;
  if (fresh || !S.built) { if (S.built) { S.ui->stop(); S.game->stopGraphics(); } if (!gl::init()) { fail(gl::error); return; } S.game->startGraphics(); S.ui->start(); S.built = true; }
}
static void onCommand(android_app*, int32_t cmd) {
  switch (cmd) {
    case APP_CMD_INIT_WINDOW: if (app->window) openWindow(); break; case APP_CMD_TERM_WINDOW: S.screen.close(); break; case APP_CMD_GAINED_FOCUS: S.focus = true; break; case APP_CMD_LOST_FOCUS: S.focus = false; break;
    case APP_CMD_RESUME: S.active = true; S.speaker.open(S.game->sound); running(true); break; case APP_CMD_PAUSE: S.active = false; S.speaker.close(); running(false); if (S.game->page == Page::Flight && S.game->loading >= 1) S.game->act(Act::Menu); break;
    case APP_CMD_LOW_MEMORY: platform::log("the phone is short of memory"); break; default: break;
  }
}

// ---- fingers, keys and game controllers -----------------------------------------------------------------------------------------

static bool key(int32_t k, bool down, bool first) {
  Commands& c = S.ui->device; double v = down ? 1 : 0; Game& g = *S.game; auto act = [&](Act a) { if (first) g.act(a); return true; };
  switch (k) {
    case AKEYCODE_BACK: if (!down) S.ui->back(); return true; case AKEYCODE_BUTTON_A: case AKEYCODE_R: c.lift = v; return true; case AKEYCODE_BUTTON_B: case AKEYCODE_F: c.lift = -v; return true; case AKEYCODE_BUTTON_L1: case AKEYCODE_Q: c.roll = -v; return true; case AKEYCODE_BUTTON_R1: case AKEYCODE_E: c.roll = v; return true;
    case AKEYCODE_BUTTON_X: case AKEYCODE_X: c.brake = down; return true; case AKEYCODE_BUTTON_THUMBL: case AKEYCODE_SHIFT_LEFT: c.boost = down; return true; case AKEYCODE_W: c.throttle = v; return true; case AKEYCODE_S: c.throttle = -v; return true; case AKEYCODE_A: c.yaw = -v; return true; case AKEYCODE_D: c.yaw = v; return true;
    case AKEYCODE_DPAD_UP: if (down) return act(Act::LevelUp); return true; case AKEYCODE_DPAD_DOWN: if (down) return act(Act::LevelDown); return true; case AKEYCODE_BUTTON_Y: case AKEYCODE_V: if (down) return act(Act::View); return true; case AKEYCODE_BUTTON_START: case AKEYCODE_ESCAPE: if (!down) S.ui->back(); return true; case AKEYCODE_BUTTON_SELECT: case AKEYCODE_M: if (down) return act(Act::Map); return true;
    case AKEYCODE_BUTTON_THUMBR: case AKEYCODE_G: if (down) return act(Act::Gear); return true; case AKEYCODE_L: if (down) return act(Act::Land); return true; case AKEYCODE_P: if (down) return act(Act::Autopilot); return true; default: return false; // volume and other keys stay with the phone
  }
}
static int32_t onInput(android_app*, AInputEvent* e) {
  if (!S.ui) return 0; int32_t src = AInputEvent_getSource(e);
  if (AInputEvent_getType(e) == AINPUT_EVENT_TYPE_KEY) { int a = AKeyEvent_getAction(e); return key(AKeyEvent_getKeyCode(e), a == AKEY_EVENT_ACTION_DOWN, a == AKEY_EVENT_ACTION_DOWN && AKeyEvent_getRepeatCount(e) == 0); }
  int act = AMotionEvent_getAction(e), what = act & AMOTION_EVENT_ACTION_MASK; size_t n = AMotionEvent_getPointerCount(e), at = (act & AMOTION_EVENT_ACTION_POINTER_INDEX_MASK) >> AMOTION_EVENT_ACTION_POINTER_INDEX_SHIFT;
  if ((src & AINPUT_SOURCE_JOYSTICK) == AINPUT_SOURCE_JOYSTICK) { auto ax = [&](int k) { double v = AMotionEvent_getAxisValue(e, k, 0); return std::abs(v) < .14 ? 0 : v * std::abs(v); }; Commands& c = S.ui->device; c.yaw = ax(AMOTION_EVENT_AXIS_X); c.pitch = ax(AMOTION_EVENT_AXIS_Y); c.side = ax(AMOTION_EVENT_AXIS_Z); double t = std::max(ax(AMOTION_EVENT_AXIS_RTRIGGER), ax(AMOTION_EVENT_AXIS_GAS)), b = std::max(ax(AMOTION_EVENT_AXIS_LTRIGGER), ax(AMOTION_EVENT_AXIS_BRAKE)); c.throttle = t - b; double ry = ax(AMOTION_EVENT_AXIS_RZ); c.lift = -ry; return 1; }
  auto send = [&](size_t i, Ui::Phase p) { S.ui->touch(AMotionEvent_getPointerId(e, i), p, AMotionEvent_getX(e, i), AMotionEvent_getY(e, i)); };
  switch (what) { case AMOTION_EVENT_ACTION_DOWN: case AMOTION_EVENT_ACTION_POINTER_DOWN: send(at, Ui::Down); break; case AMOTION_EVENT_ACTION_UP: case AMOTION_EVENT_ACTION_POINTER_UP: send(at, Ui::Up); break; case AMOTION_EVENT_ACTION_MOVE: for (size_t i = 0; i < n; i++) send(i, Ui::Move); break; case AMOTION_EVENT_ACTION_CANCEL: for (size_t i = 0; i < n; i++) send(i, Ui::Cancel); break; default: return 0; } return 1;
}

void android_main(android_app* a) {
  app = a; vm = a->activity->vm; S.active = S.focus = S.built = false; S.rate = -1; S.screen = {}; a->onAppCmd = onCommand; a->onInputEvent = onInput; folder = a->activity->internalDataPath; hole.fresh = true;
  { JNIEnv* e = env(); jclass k = e->GetObjectClass(a->activity->clazz); java = (jclass)e->NewGlobalRef(k); jDecode = e->GetStaticMethodID(java, "decode", "(Ljava/nio/ByteBuffer;I)Landroid/graphics/Bitmap;"); jHttp = e->GetStaticMethodID(java, "http", "(Ljava/lang/String;[I)[B"); jBuzz = e->GetStaticMethodID(java, "buzz", "(I)V"); jFail = e->GetStaticMethodID(java, "fail", "(Ljava/lang/String;)V"); }
  setpriority(PRIO_PROCESS, 0, -8); bool stopped = platform::saved("running.txt") == "1"; Game game; Ui ui(game); S.game = &game; S.ui = &ui;
  if (stopped) { static const char* N[] = {"low", "medium", "high", "ultra"}; int q = game.settings.quality; if (q > 0) { game.settings.quality = q - 1; game.settings.save(); game.notice = std::string("The game stopped last time, so the picture quality is now ") + N[q - 1] + ". You can change it in Settings."; } }
  float density = AConfiguration_getDensity(a->config) / 160.f; if (density < .5f || density > 8) density = 2.5f; S.lastFrame = platform::now();
  while (!a->destroyRequested) {
    for (;;) { android_poll_source* src = nullptr; int ev, r = ALooper_pollOnce(S.active && S.screen.s != EGL_NO_SURFACE ? 0 : 200, nullptr, &ev, (void**)&src); if (r < 0) break; if (src) src->process(a, src); if (a->destroyRequested) break; }
    if (a->destroyRequested || !S.active || !S.built || S.screen.s == EGL_NO_SURFACE) { S.lastFrame = platform::now(); continue; }
    if (S.speaker.lost) { S.speaker.close(); S.speaker.open(game.sound); } frameRate(); S.screen.size(); if (S.screen.w < 8 || S.screen.h < 8) continue;
    double t = platform::now(), raw = t - S.lastFrame; if (game.settings.rate == 30 && raw < 1 / 31.) { timespec w{0, long((1 / 31. - raw) * 1e9)}; nanosleep(&w, nullptr); t = platform::now(); raw = t - S.lastFrame; } S.lastFrame = t; game.width = S.screen.w; game.height = S.screen.h; if (hole.fresh) { hole.fresh = false; ui.insets = {hole.l, hole.t, hole.r, hole.b}; }
    ui.input(); game.frame(raw); game.world->show(game.settings.sharp > 1 ? 1 : .7); ui.draw(S.screen.w, S.screen.h, density);
    if (!eglSwapBuffers(S.screen.d, S.screen.s)) { EGLint err = eglGetError(); platform::log("picture not shown: %x", err); if (err == EGL_CONTEXT_LOST) { eglDestroyContext(S.screen.d, S.screen.c); S.screen.c = EGL_NO_CONTEXT; S.screen.close(); if (a->window) openWindow(); } }
    if (ui.restart) { ui.restart = false; ui.stop(); game.stopGraphics(); game.startGraphics(); ui.start(); S.lastFrame = platform::now(); } if (ui.leave) { ui.leave = false; ANativeActivity_finish(a->activity); }
  }
  S.speaker.close(); if (S.built && S.screen.s != EGL_NO_SURFACE) { ui.stop(); game.stopGraphics(); } else if (S.built) { eglMakeCurrent(S.screen.d, EGL_NO_SURFACE, EGL_NO_SURFACE, S.screen.c); ui.stop(); game.stopGraphics(); } S.screen.close(); if (S.screen.c != EGL_NO_CONTEXT) eglDestroyContext(S.screen.d, S.screen.c); eglTerminate(S.screen.d); S.game = nullptr; S.ui = nullptr;
}
