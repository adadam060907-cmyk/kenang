/* 1. Pasang link dari config.js */
(function () {
  var L = window.KENANG_LINKS || {};
  document.querySelectorAll("[data-link]").forEach(function (el) {
    var k = el.getAttribute("data-link");
    var v = L[k];
    if (k === "email") { el.href = v ? "mailto:" + v : "#"; return; }
    el.href = v || "#";
    if (v) { el.target = "_blank"; el.rel = "noopener"; }
  });
})();

/* 2. Slideshow hero (3 saat, slide ke kiri, dot penunjuk) */
(function () {
  var hero = document.querySelector(".hero");
  if (!hero) return;
  var track = hero.querySelector(".hero-track");
  var dotsBox = hero.querySelector(".hero-dots");
  var slides = track.children.length;
  var i = 0, busy = false, timer;
  track.appendChild(track.children[0].cloneNode(true)); // klon utk loop

  for (var d = 0; d < slides; d++) {
    var b = document.createElement("button");
    b.setAttribute("aria-label", "Gambar " + (d + 1));
    b.dataset.i = d;
    dotsBox.appendChild(b);
  }
  function dots() {
    Array.prototype.forEach.call(dotsBox.children, function (el, n) {
      el.classList.toggle("on", n === i % slides);
    });
  }
  function go(n, anim) {
    track.style.transition = anim === false ? "none" : "transform .6s ease";
    track.style.transform = "translateX(" + (-100 * n) + "%)";
    i = n; dots();
  }
  function next() {
    if (busy) return;
    busy = true; go(i + 1);
  }
  track.addEventListener("transitionend", function () {
    if (i >= slides) { go(0, false); void track.offsetWidth; }
    busy = false;
  });
  function start() { clearInterval(timer); timer = setInterval(next, 3000); }
  dotsBox.addEventListener("click", function (e) {
    if (e.target.dataset.i === undefined) return;
    busy = false; go(+e.target.dataset.i); start();
  });
  var x0 = null;
  hero.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) < 40) return;
    busy = false;
    if (dx < 0) next(); else go(i > 0 ? i - 1 : slides - 1);
    start();
  });
  go(0, false); start();
})();

/* 3. Zoom gambar beads */
(function () {
  var items = document.querySelectorAll("[data-zoom]");
  if (!items.length) return;
  var box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = '<img alt=""><button aria-label="Tutup">&times;</button>';
  document.body.appendChild(box);
  var img = box.querySelector("img");
  items.forEach(function (el) {
    el.addEventListener("click", function () {
      img.src = el.getAttribute("data-zoom");
      box.classList.add("open");
    });
  });
  box.addEventListener("click", function () { box.classList.remove("open"); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") box.classList.remove("open");
  });
})();
