// Background threads. Work runs there, most urgent first; what it returns runs on the main thread later.
#pragma once
#include <condition_variable>
#include <deque>
#include <functional>
#include <map>
#include <mutex>
#include <thread>
#include <vector>

class Pool {
public:
  using Done = std::function<void()>; using Work = std::function<Done()>;
  explicit Pool(int threads) { for (int i = 0; i < threads; i++) team.emplace_back([this] { run(); }); }
  ~Pool() { { std::lock_guard l(m); quit = true; } cv.notify_all(); for (auto& t : team) t.join(); }
  int add(double priority, Work w) { std::lock_guard l(m); jobs[++last] = {priority, std::move(w)}; cv.notify_one(); return last; }
  void setPriority(int id, double p) { std::lock_guard l(m); if (auto j = jobs.find(id); j != jobs.end()) j->second.priority = p; }
  void cancel(int id) { std::lock_guard l(m); jobs.erase(id); for (auto& d : ready) if (d.first == id) d.second = nullptr; if (running.count(id)) dropped.insert({id, true}); }
  // Runs finished results on this thread for about `seconds`.
  void drain(double seconds, double (*clock)()) {
    double end = clock() + seconds;
    do { std::pair<int, Done> d; { std::lock_guard l(m); if (ready.empty()) return; d = std::move(ready.front()); ready.pop_front(); } if (d.second) d.second(); } while (clock() < end);
  }
  size_t waiting() { std::lock_guard l(m); return jobs.size() + running.size() + ready.size(); }
private:
  struct Job { double priority; Work work; };
  std::vector<std::thread> team; std::mutex m; std::condition_variable cv; std::map<int, Job> jobs; std::map<int, bool> running, dropped; std::deque<std::pair<int, Done>> ready; int last = 0; bool quit = false;
  void run() {
    for (;;) {
      int id; Work w;
      {
        std::unique_lock l(m); cv.wait(l, [&] { return quit || !jobs.empty(); }); if (quit) return;
        auto best = jobs.begin(); for (auto i = jobs.begin(); i != jobs.end(); ++i) if (i->second.priority < best->second.priority) best = i;
        id = best->first; w = std::move(best->second.work); jobs.erase(best); running[id] = true;
      }
      Done d = w();
      std::lock_guard l(m); running.erase(id); if (dropped.erase(id) == 0 && !quit) ready.emplace_back(id, std::move(d));
    }
  }
};
