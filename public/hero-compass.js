/*
 * Hero compass behaviour (step 154.5, DESIGN.md ## Motion). Compass Digital.
 *
 * Shipped as a static asset, NOT bundled into the home route, and injected by a
 * tiny inline bootstrap only on the visitor's first interaction. That keeps the
 * home page's first-load JS under the 150 KB budget (the page had ~1 KB of
 * headroom, too little for any bundled client component) while still giving the
 * needle to real visitors the instant they move, press a key or touch.
 *
 * The red needle points at the pointer with a damped-spring swing (K=30, C=3.6,
 * FOLLOW=2), settles the short way round, and returns to north when the pointer
 * leaves or the compass scrolls out of view; the dial turns slowly on scroll.
 * Under prefers-reduced-motion the needle jumps straight to the angle with no
 * swing and the dial does not spin. Only transform (rotate) is animated, so
 * there is no layout shift. Ported from the approved preview (design-preview).
 */
(function () {
  "use strict";
  var svg = document.querySelector("[data-compass-svg]");
  var needle = document.querySelector("[data-compass-needle]");
  var bezel = document.querySelector("[data-compass-bezel]");
  var hint = document.querySelector("[data-compass-hint]");
  if (!svg || !needle || !bezel) return;

  var DEG = Math.PI / 180;
  var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reduced = mq.matches;

  var K = 30; // stiffness per unit field (~0.9 Hz in Earth's field)
  var C = 3.6; // damping from the liquid
  var FOLLOW = 2; // how firmly it follows the pointer vs north's pull

  // Start at 0deg — exactly where the SSR/CSS renders the needle (north) — so
  // there is no visible snap when the behaviour loads. The spring then swings
  // it to the pointer/north from there (154.5 audit finding 3).
  var th = 0; // needle angle, clockwise from top
  var om = 0; // angular speed (rad/s)
  var north = 0; // where north is on screen
  var pointer = null;
  var running = false;
  var last = null;
  var still = 0;
  var inView = true;
  var raf = 0;

  function draw() {
    needle.style.transform = "rotate(" + (th / DEG).toFixed(2) + "deg)";
  }
  draw();

  function field() {
    if (pointer && inView) {
      var r = svg.getBoundingClientRect();
      var dx = pointer.x - (r.left + r.width / 2);
      var dy = pointer.y - (r.top + r.height / 2);
      // right on the hub there is no direction to point in: keep north
      if (dx * dx + dy * dy > 64) {
        return { a: Math.atan2(dx, -dy), s: FOLLOW };
      }
    }
    return { a: north, s: 1 };
  }

  function step(t) {
    if (last === null) last = t;
    var dt = Math.min((t - last) / 1000, 1 / 20);
    last = t;
    var f = field();
    var n = Math.max(1, Math.ceil(dt / 0.006));
    var h = dt / n;
    for (var i = 0; i < n; i++) {
      om += (-K * f.s * Math.sin(th - f.a) - C * om) * h;
      th += om * h;
    }
    draw();
    still =
      Math.abs(om) < 0.004 && Math.abs(Math.sin(th - f.a)) < 0.002
        ? still + 1
        : 0;
    if (still > 8 || !inView) {
      running = false;
      last = null;
      return;
    }
    raf = requestAnimationFrame(step);
  }

  function wake() {
    // reduced motion: jump straight to the angle. Off screen: settle on north.
    if (reduced || !inView) {
      om = 0;
      th = field().a;
      draw();
      return;
    }
    if (!running && inView) {
      running = true;
      still = 0;
      raf = requestAnimationFrame(step);
    }
  }

  // --- pointer: follow it anywhere in the window; a finger only while down
  function onMove(e) {
    if (!e.isPrimary) return;
    pointer = { x: e.clientX, y: e.clientY };
    wake();
  }
  function onDown(e) {
    if (e.pointerType !== "mouse") {
      pointer = { x: e.clientX, y: e.clientY };
      wake();
    }
  }
  function drop(e) {
    if (!e || e.pointerType !== "mouse") {
      pointer = null;
      wake();
    }
  }
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("pointerup", drop, { passive: true });
  window.addEventListener("pointercancel", drop, { passive: true });
  document.addEventListener("mouseout", function (e) {
    if (!e.relatedTarget) {
      pointer = null;
      wake();
    }
  });
  window.addEventListener("blur", function () {
    pointer = null;
    wake();
  });

  function turnDial() {
    if (reduced) return;
    var y = window.scrollY || window.pageYOffset || 0;
    bezel.style.transform = "rotate(" + (-y / 12.5).toFixed(2) + "deg)";
  }

  // --- in-view: pause the loop off screen, return to north
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      if (entries[0]) inView = entries[0].isIntersecting;
      // A jump back to the top (Home key, link) fires no scroll event while the
      // compass is in view, so set the dial here too or it stays turned.
      if (inView) turnDial();
      wake();
    }).observe(svg);
  }

  // --- scroll turns the bezel slowly and jostles the needle (motion only)
  if (!reduced) {
    window.addEventListener(
      "scroll",
      function () {
        if (!inView) return;
        turnDial();
        wake();
      },
      { passive: true },
    );
    svg.addEventListener("click", function () {
      om += (Math.random() < 0.5 ? -1 : 1) * (5 + Math.random() * 3);
      wake();
    });
  }

  // --- react to a change in the reduced-motion preference
  mq.addEventListener("change", function () {
    reduced = mq.matches;
    if (reduced) bezel.style.transform = "";
    wake();
  });

  // --- real (true) north from the device sensor, where the policy allows it.
  // The site's Permissions-Policy switches accelerometer/gyroscope/magnetometer
  // off by default (docs/security.md); registering an orientation listener while
  // they are blocked logs a policy violation, so only reach for the sensor when
  // allowed. Enabling real north later means allowing those three features
  // (self) in next.config.ts.
  function setHeading(h) {
    if (typeof h !== "number" || isNaN(h)) return;
    var sa =
      (screen.orientation && screen.orientation.angle) ||
      window.orientation ||
      0;
    north = -(h + sa) * DEG;
    wake();
  }
  function onAbsolute(e) {
    if (e.absolute !== false && e.alpha != null) setHeading(360 - e.alpha);
  }
  function onWebkit(e) {
    if (typeof e.webkitCompassHeading === "number" && e.webkitCompassHeading >= 0) {
      setHeading(e.webkitCompassHeading);
    }
  }
  var fp = document.featurePolicy;
  var sensorsAllowed =
    !fp ||
    typeof fp.allowsFeature !== "function" ||
    (fp.allowsFeature("accelerometer") && fp.allowsFeature("gyroscope"));
  if (sensorsAllowed && "ondeviceorientationabsolute" in window) {
    window.addEventListener("deviceorientationabsolute", onAbsolute);
  } else if (sensorsAllowed && window.DeviceOrientationEvent) {
    if (typeof window.DeviceOrientationEvent.requestPermission === "function") {
      // iPhone and iPad ask first; offer it only on touch screens
      if (hint && window.matchMedia("(pointer: coarse)").matches) {
        hint.hidden = false;
        hint.addEventListener("click", function () {
          window.DeviceOrientationEvent.requestPermission()
            .then(function (state) {
              if (state === "granted") {
                window.addEventListener("deviceorientation", onWebkit);
                hint.hidden = true;
              }
            })
            .catch(function () {
              hint.hidden = true;
            });
        });
      }
    } else {
      window.addEventListener("deviceorientation", onWebkit);
    }
  }

  // Seed from the interaction that loaded this file, so the needle responds now.
  var first = window.__compassFirstEvent;
  if (first && typeof first.clientX === "number" && first.isPrimary !== false) {
    pointer = { x: first.clientX, y: first.clientY };
  }
  wake();
})();
