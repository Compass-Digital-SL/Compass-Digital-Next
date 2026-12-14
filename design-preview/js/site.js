/* Compass Digital — design preview (152.3). Small, dependency-free. */
(function () {
  "use strict";
  var WA = "https://wa.me/94763651998?text=";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---- mobile menu ---- */
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
        btn.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        btn.focus();
      }
    });
  }

  /* ---- bearing helpers ---- */
  var POINTS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  function bearing(deg) {
    var d = ((Math.round(deg) % 360) + 360) % 360;
    return ("00" + d).slice(-3) + "° " + POINTS[Math.round(d / 45) % 8];
  }

  /* ---- the needle: settles on North once, on load ---- */
  var needle = document.querySelector(".compass .needle");
  var readout = document.querySelector(".compass-readout b");
  function setNeedle(a) {
    needle.style.transform = "rotate(" + a + "deg)";
    if (readout) readout.textContent = bearing(a);
  }
  if (needle) {
    if (reduce.matches) {
      setNeedle(0);
    } else {
      // damped spring: starts off-heading, swings past North twice, comes to rest
      var start = -58, k = 34, c = 5.2, x = start, v = 0, last = null, still = 0;
      setNeedle(start);
      var step = function (t) {
        if (last === null) last = t;
        var dt = Math.min((t - last) / 1000, 1 / 30);
        last = t;
        var a = -k * x - c * v;
        v += a * dt;
        x += v * dt;
        setNeedle(x);
        still = Math.abs(x) < 0.05 && Math.abs(v) < 0.05 ? still + 1 : 0;
        if (still < 6) requestAnimationFrame(step);
        else setNeedle(0);
      };
      setTimeout(function () { requestAnimationFrame(step); }, 350);
    }
  }

  /* ---- pick your problem ---- */
  var answer = document.querySelector(".answer");
  var problems = document.querySelectorAll(".problem");
  function pick(b) {
    problems.forEach(function (p) { p.setAttribute("aria-pressed", String(p === b)); });
    var d = b.dataset;
    answer.querySelector("[data-a=deg]").textContent = bearing(+d.deg);
    answer.querySelector("[data-a=service]").textContent = d.service;
    answer.querySelector("[data-a=text]").textContent = d.text;
    var svc = answer.querySelector("[data-a=link]");
    svc.href = d.href;
    svc.querySelector("span").textContent = "About " + d.service.toLowerCase();
    var wa = answer.querySelector("[data-a=wa]");
    wa.href = WA + encodeURIComponent("Hi Compass Digital, I'd like to talk about " + d.topic + ".");
    wa.querySelector("span").textContent = "Talk to us about " + d.topic;
    answer.setAttribute("data-empty", "false");
    // on phones the answer sits below the list: bring it into view
    var r = answer.getBoundingClientRect();
    if (r.top > window.innerHeight - 120) {
      answer.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
    }
  }
  problems.forEach(function (b) {
    b.addEventListener("click", function () { pick(b); });
  });

  /* ---- contact form (preview only: nothing is sent) ---- */
  var form = document.querySelector("form.form");
  if (form) {
    var topic = new URLSearchParams(location.search).get("topic");
    var sel = form.querySelector("select");
    if (topic && sel) {
      Array.prototype.forEach.call(sel.options, function (o) { if (o.value === topic) sel.value = topic; });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var first = null;
      form.querySelectorAll("[required]").forEach(function (f) {
        var bad = !f.value.trim();
        f.setAttribute("aria-invalid", String(bad));
        if (bad && !first) first = f;
      });
      var status = form.querySelector(".form-status");
      if (first) { status.hidden = true; first.focus(); return; }
      status.hidden = false;
      status.focus();
    });
    form.querySelectorAll("[required]").forEach(function (f) {
      f.addEventListener("input", function () {
        if (f.getAttribute("aria-invalid") === "true" && f.value.trim()) f.setAttribute("aria-invalid", "false");
      });
    });
  }
})();
