/* alltarsystems.com home page: the little it needs.
   1. Map reels load and play only while on screen (phones: no 15 MB up front).
   2. The demo invoice gets stamped once, when it scrolls into view. */
document.documentElement.classList.add("js");

(function () {
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  var hero = document.querySelector(".hero-reel");
  if (hero && (reduce || saveData)) { hero.removeAttribute("autoplay"); hero.pause(); }

  if (!("IntersectionObserver" in window)) {
    var inv = document.querySelector(".invoice"); if (inv) inv.classList.add("stamped");
    return;
  }

  var reels = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        if (reduce || saveData) return;               // posters only
        if (v.dataset.src) { v.src = v.dataset.src; v.removeAttribute("data-src"); }
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      } else if (!v.paused) v.pause();
    });
  }, { rootMargin: "120px 0px", threshold: 0.25 });
  document.querySelectorAll(".map video").forEach(function (v) { reels.observe(v); });

  var stamp = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("stamped"); stamp.unobserve(e.target); }
    });
  }, { threshold: 0.6 });
  document.querySelectorAll(".invoice").forEach(function (el) { stamp.observe(el); });
})();
