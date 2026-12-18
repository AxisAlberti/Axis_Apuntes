(function () {
  var N = 20;
  var quizzes = Array.prototype.slice.call(document.querySelectorAll(".quiz"));
  if (quizzes.length <= N) return;
  var path = window.location.pathname;
  var progressKey = "quiz_progress_" + path;
  var selKey = "quiz_selection_" + path;
  var ids = quizzes.map(function (q) { return q.id; });
  var chosen = null;
  try {
    var progress = localStorage.getItem(progressKey);
    var saved = JSON.parse(localStorage.getItem(selKey) || "null");
    if (progress && progress !== "{}" && saved) {
      chosen = saved.filter(function (id) { return ids.indexOf(id) !== -1; });
      if (chosen.length !== N) chosen = null;
    }
  } catch (e) { chosen = null; }
  if (!chosen) {
    var pool = ids.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = pool[i]; pool[i] = pool[j]; pool[j] = t;
    }
    chosen = pool.slice(0, N);
    try { localStorage.setItem(selKey, JSON.stringify(chosen)); } catch (e) {}
  }
  quizzes.forEach(function (q) {
    if (chosen.indexOf(q.id) === -1) q.parentNode.removeChild(q);
  });
  document.addEventListener("click", function (ev) {
    if (!ev.target.closest(".quiz-intro-reset, .quiz-results-reset, .quiz-reset-all-link")) return;
    setTimeout(function () {
      try {
        if (localStorage.getItem(progressKey) === "{}") window.location.reload();
      } catch (e) {}
    }, 300);
  });
})();
