// Background threads. Work runs there, most urgent first; what it returns runs on the main thread later.
#pragma once
#include <condition_variable>
#include <deque>
#include <functional>
#include <map>
#include <memory>
#include <mutex>
#include <sys/resource.h>
#include <thread>
#include <vector>

class Pool {
public:
  using Done = std::function<void()>; using Work = std::function<Done()>;
  // patient: wait for running work when the pool ends. Not patient: a slow download finishes on its own and is thrown away.
  explicit Pool(int threads, bool patient = true) : k(std::make_shared<Kept>()), patient(patient) { for (int i = 0; i < threads; i++) team.emplace_back([k = k] { setpriority(PRIO_PROCESS, 0, 4); run(*k); }); } // a little less urgent than drawing
  ~Pool() { { std::lock_guard l(k->m); k->quit = true; k->jobs.clear(); } k->cv.notify_all(); for (auto& t : team) if (patient) t.join(); else t.detach(); }
  int add(double priority, Work w) { std::lock_guard l(k->m); k->jobs[++k->last] = {priority, std::move(w)}; k->cv.notify_one(); return k->last; }
  void setPriority(int id, double p) { std::lock_guard l(k->m); if (auto j = k->jobs.find(id); j != k->jobs.end()) j->second.priority = p; }
  void cancel(int id) { std::lock_guard l(k->m); k->jobs.erase(id); for (auto& d : k->ready) if (d.first == id) d.second = nullptr; if (k->running.count(id)) k->dropped.insert({id, true}); }
  // Runs finished results on this thread for about `seconds`.
  void drain(double seconds, double (*clock)()) {
    double end = clock() + seconds;
    do { std::pair<int, Done> d; { std::lock_guard l(k->m); if (k->ready.empty()) return; d = std::move(k->ready.front()); k->ready.pop_front(); } if (d.second) d.second(); } while (clock() < end);
  }
  size_t waiting() { std::lock_guard l(k->m); return k->jobs.size() + k->running.size() + k->ready.size(); }
private:
  struct Job { double priority; Work work; };
  struct Kept { std::mutex m; std::condition_variable cv; std::map<int, Job> jobs; std::map<int, bool> running, dropped; std::deque<std::pair<int, Done>> ready; int last = 0; bool quit = false; };
  std::shared_ptr<Kept> k; std::vector<std::thread> team; bool patient;
  static void run(Kept& k) {
    for (;;) {
      int id; Work w;
      {
        std::unique_lock l(k.m); k.cv.wait(l, [&] { return k.quit || !k.jobs.empty(); }); if (k.quit) return;
        auto best = k.jobs.begin(); for (auto i = k.jobs.begin(); i != k.jobs.end(); ++i) if (i->second.priority < best->second.priority) best = i;
        id = best->first; w = std::move(best->second.work); k.jobs.erase(best); k.running[id] = true;
      }
      Done d = w();
      std::lock_guard l(k.m); k.running.erase(id); if (k.dropped.erase(id) == 0 && !k.quit) k.ready.emplace_back(id, std::move(d));
    }
  }
};
