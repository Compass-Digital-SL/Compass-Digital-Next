/* Compass Digital — design preview (152.4 round 2). Small, dependency-free. */
(function () {
  "use strict";
  var WA = "https://wa.me/94763651998?text=";
  /* Design preview only: add ?motion=on to the address to see the motion even when the
     computer asks for less (Windows "Animation effects" off). It lasts for this tab. */
  var force = false;
  try {
    if (/[?&]motion=on\b/.test(location.search)) sessionStorage.setItem("cd-motion", "on");
    if (/[?&]motion=off\b/.test(location.search)) sessionStorage.removeItem("cd-motion");
    force = sessionStorage.getItem("cd-motion") === "on";
  } catch (e) { force = /[?&]motion=on\b/.test(location.search); }
  document.documentElement.classList.toggle("force-motion", force);
  var reduce = { matches: !force && window.matchMedia("(prefers-reduced-motion: reduce)").matches };
  var DEG = Math.PI / 180;

  /* =========================================================
     Sound: tiny clicks made in the browser (Web Audio), no files.
     Browsers only allow sound after the first tap or key press.
     ========================================================= */
  var Sound = (function () {
    var AC = window.AudioContext || window.webkitAudioContext;
    var KEY = "cd-sound";
    var on = true;
    try { on = localStorage.getItem(KEY) !== "off"; } catch (e) { /* storage blocked */ }
    var ctx = null, noise = null, unlocked = false, lastTick = 0;

    function init() {
      if (ctx || !AC) return;
      ctx = new AC();
      var len = Math.floor(ctx.sampleRate * 0.06);
      noise = ctx.createBuffer(1, len, ctx.sampleRate);
      var d = noise.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    function unlock() {
      if (!on || !AC) return;
      init();
      if (ctx.state === "suspended") ctx.resume();
      unlocked = true;
    }
    ["pointerdown", "keydown"].forEach(function (t) {
      window.addEventListener(t, unlock, { capture: true, passive: true });
    });
    function ready() { return on && unlocked && ctx; }
    // a filtered noise burst: the "tk" of a detent
    function burst(freq, q, vol, dur) {
      var t = ctx.currentTime + 0.005;
      var src = ctx.createBufferSource();
      src.buffer = noise;
      var bp = ctx.createBiquadFilter();
      bp.type = "bandpass"; bp.frequency.value = freq; bp.Q.value = q;
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(bp); bp.connect(g); g.connect(ctx.destination);
      src.start(t); src.stop(t + dur + 0.03);
    }
    // a short low body under the click
    function thump(freq, vol, dur) {
      var t = ctx.currentTime + 0.005;
      var o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(freq * 0.6, t + dur);
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + dur + 0.03);
    }
    return {
      supported: !!AC,
      isOn: function () { return on; },
      set: function (v) {
        on = v;
        try { localStorage.setItem(KEY, v ? "on" : "off"); } catch (e) { /* storage blocked */ }
        if (v) unlock();
      },
      // bezel detent: light, slightly different each time
      tick: function (vol) {
        if (!ready()) return;
        var now = performance.now();
        if (now - lastTick < 40) return;
        lastTick = now;
        burst(2700 + Math.random() * 900, 8, vol || 0.05, 0.028);
      },
      // a press: crisp click with a little body
      click: function () {
        if (!ready()) return;
        burst(1900, 3, 0.12, 0.045);
        thump(190, 0.07, 0.07);
      }
    };
  })();

  /* sound toggle, added to the header (needs JS anyway) */
  var headerRow = document.querySelector(".site-header .wrap");
  if (headerRow && Sound.supported) {
    var sb = document.createElement("button");
    sb.type = "button";
    sb.className = "sound-btn";
    sb.title = "Sound effects";
    sb.setAttribute("aria-pressed", String(Sound.isOn()));
    sb.innerHTML = '<span class="vh">Sound effects</span><svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">' +
      '<path d="M3 7.6h2.8L9.6 4.4v11.2L5.8 12.4H3Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<g class="w" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M12.6 7.6a3.4 3.4 0 0 1 0 4.8"/><path d="M14.8 5.4a6.5 6.5 0 0 1 0 9.2"/></g>' +
      '<path class="x" d="m12.8 8 4 4m0-4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
    sb.addEventListener("click", function () {
      var v = !Sound.isOn();
      Sound.set(v);
      sb.setAttribute("aria-pressed", String(v));
      if (v) Sound.click();
    });
    headerRow.insertBefore(sb, headerRow.querySelector(".header-cta") || headerRow.querySelector(".menu-btn"));
  }
  // every press of a link or button clicks
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("a, button, .arc-track > li");
    if (t && !t.classList.contains("sound-btn")) Sound.click();
  });

  /* ---- mobile menu (full-screen sheet) ---- */
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  var behind = document.querySelectorAll("main, .site-footer, .local-nav, .skip");
  function setMenu(open) {
    btn.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    behind.forEach(function (el) { el.inert = open; });
    if (open) { var first = nav.querySelector("a"); if (first) first.focus(); }
  }
  if (btn && nav) {
    btn.addEventListener("click", function () {
      setMenu(btn.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        btn.focus();
      }
    });
    window.matchMedia("(min-width: 1024px)").addEventListener("change", function (m) {
      if (m.matches) setMenu(false);
    });
  }

  /* ---- service pages: one header. The sub-links row stays out of the way
         until the hero has scrolled past, then slides in under the top bar. ---- */
  var localNav = document.querySelector(".local-nav");
  var localHero = localNav && document.querySelector("main > .hero, main > .page-hero");
  if (localNav && localHero && "IntersectionObserver" in window) {
    localNav.classList.add("is-float");
    new IntersectionObserver(function (es) {
      localNav.classList.toggle("is-shown", !es[0].isIntersecting);
    }, { rootMargin: "-80px 0px 0px 0px" }).observe(localHero);
  }

  /* =========================================================
     Scrolling: a light detent click every 5° the bezel turns
     (one tick mark), anywhere on the page.
     ========================================================= */
  var PX_PER_DEG = 12.5;               // 5° of bezel = 62.5 px of scroll
  var lastY = window.scrollY, travel = 0;
  var scrollListeners = [];
  window.addEventListener("scroll", function () {
    var y = window.scrollY, dy = y - lastY;
    lastY = y;
    travel += Math.abs(dy);
    if (travel >= PX_PER_DEG * 5) { travel %= PX_PER_DEG * 5; Sound.tick(); }
    for (var i = 0; i < scrollListeners.length; i++) scrollListeners[i](y, dy);
  }, { passive: true });

  /* =========================================================
     The compass.
     While the pointer (or a finger) is on the page, the red end of
     the needle points straight at it, from anywhere in the window.
     When the pointer leaves, it swings back to north: real north on
     a phone with a compass sensor, otherwise the top of the screen.
     The needle has weight and the liquid damps it, so it swings a
     little past, comes back and settles, always the short way round.
     ========================================================= */
  var compass = document.querySelector(".compass");
  if (compass) (function () {
    var svg = compass.querySelector("svg");
    var needle = compass.querySelector(".needle");
    var bezel = compass.querySelector(".bezel");
    var hint = compass.querySelector(".compass-hint");
    var K = 30;          // stiffness per unit field (sets the swing rate, ~0.9 Hz in Earth's field)
    var C = 3.6;         // damping from the liquid
    var FOLLOW = 2;      // how firmly it follows the pointer, relative to north's pull
    var th = reduce.matches ? 0 : -58 * DEG;   // needle angle, clockwise from the top of the screen
    var om = 0;                                // angular speed (rad/s)
    var north = 0;                             // where north is on screen
    var pointer = null, running = false, last = null, still = 0, inView = true, travelled = 0;

    function draw() { needle.style.transform = "rotate(" + (th / DEG).toFixed(2) + "deg)"; }
    draw();

    function field() {
      if (pointer && inView) {
        var r = svg.getBoundingClientRect();
        var dx = pointer.x - (r.left + r.width / 2);
        var dy = pointer.y - (r.top + r.height / 2);
        // right on the hub there is no direction to point in: keep north
        if (dx * dx + dy * dy > 64) return { a: Math.atan2(dx, -dy), s: FOLLOW };
      }
      return { a: north, s: 1 };
    }
    function step(t) {
      if (last === null) last = t;
      var dt = Math.min((t - last) / 1000, 1 / 20);
      last = t;
      var f = field();
      var n = Math.max(1, Math.ceil(dt / 0.006)), h = dt / n, th0 = th;
      for (var i = 0; i < n; i++) {
        om += (-K * f.s * Math.sin(th - f.a) - C * om) * h;
        th += om * h;
      }
      draw();
      // a very soft tick every 30° the needle travels
      travelled += Math.abs(th - th0);
      if (travelled > 30 * DEG) { travelled = 0; Sound.tick(0.035); }
      still = Math.abs(om) < 0.004 && Math.abs(Math.sin(th - f.a)) < 0.002 ? still + 1 : 0;
      if (still > 8 || !inView) { running = false; last = null; return; }
      requestAnimationFrame(step);
    }
    function wake() {
      // reduced motion: jump straight to the angle. Off screen: settle on north, unseen.
      if (reduce.matches || !inView) { om = 0; th = field().a; draw(); return; }
      if (!running && inView) { running = true; still = 0; requestAnimationFrame(step); }
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        inView = es[0].isIntersecting;
        wake();   // out of view: it goes back to north, ready for next time
      }).observe(compass);
    }

    // follow the pointer anywhere in the window; a finger only while it is down
    // (with reduced motion the needle jumps straight to the angle, no swing)
    window.addEventListener("pointermove", function (e) {
        if (!e.isPrimary) return;
        pointer = { x: e.clientX, y: e.clientY };
        wake();
      }, { passive: true });
      window.addEventListener("pointerdown", function (e) {
        if (e.pointerType !== "mouse") { pointer = { x: e.clientX, y: e.clientY }; wake(); }
      }, { passive: true });
      var drop = function (e) {
        if (!e || e.pointerType !== "mouse") { pointer = null; wake(); }
      };
      window.addEventListener("pointerup", drop, { passive: true });
      window.addEventListener("pointercancel", drop, { passive: true });
      document.addEventListener("mouseout", function (e) { if (!e.relatedTarget) { pointer = null; wake(); } });
      window.addEventListener("blur", function () { pointer = null; wake(); });

    if (!reduce.matches) {

      // tap the compass: a little flick, then it finds north again
      svg.addEventListener("click", function () {
        om += (Math.random() < 0.5 ? -1 : 1) * (5 + Math.random() * 3);
        Sound.click();
        wake();
      });

      // scrolling turns the bezel and jostles the needle a little
      scrollListeners.push(function (y, dy) {
        if (!inView) return;
        bezel.style.transform = "rotate(" + (-y / PX_PER_DEG).toFixed(2) + "deg)";
        om += Math.max(-1.5, Math.min(1.5, dy * 0.004));
        wake();
      });

      setTimeout(wake, 350);
    }

    // real north from the phone's compass sensor, when there is one
    function setHeading(h) {
      if (typeof h !== "number" || isNaN(h)) return;
      var sa = (screen.orientation && screen.orientation.angle) || window.orientation || 0;
      north = -(h + sa) * DEG;
      wake();
    }
    function onAbsolute(e) { if (e.absolute !== false && e.alpha != null) setHeading(360 - e.alpha); }
    function onWebkit(e) { if (typeof e.webkitCompassHeading === "number" && e.webkitCompassHeading >= 0) setHeading(e.webkitCompassHeading); }
    if ("ondeviceorientationabsolute" in window) {
      window.addEventListener("deviceorientationabsolute", onAbsolute);
    } else if (window.DeviceOrientationEvent) {
      if (typeof window.DeviceOrientationEvent.requestPermission === "function") {
        // iPhone and iPad ask first; offer it only on touch screens
        if (hint && window.matchMedia("(pointer: coarse)").matches) {
          hint.hidden = false;
          hint.addEventListener("click", function () {
            window.DeviceOrientationEvent.requestPermission().then(function (state) {
              if (state === "granted") {
                window.addEventListener("deviceorientation", onWebkit);
                hint.hidden = true;
              }
            }).catch(function () { hint.hidden = true; });
          });
        }
      } else {
        window.addEventListener("deviceorientation", onWebkit);
      }
    }
  })();

  /* =========================================================
     Arc carousel: the cards ride an invisible circle, like the
     rim of a compass. Arrow keys, buttons, the tick marks, a drag
     or a click on a side card turn it.
     ========================================================= */
  function Arc(root) {
    var track = root.querySelector(".arc-track");
    var items = Array.prototype.slice.call(track.children);
    var n = items.length;
    if (n < 2) return;
    var label = root.getAttribute("data-label") || "Item";
    // clone small sets so the loop never jumps in view
    var all = items.slice();
    while (all.length < 5) {
      items.forEach(function (it) {
        var c = it.cloneNode(true);
        c.setAttribute("aria-hidden", "true");
        c.setAttribute("data-clone", "");
        track.appendChild(c);
        all.push(c);
      });
    }
    var N = all.length, cur = 0, drag = 0, R = 1700, stepA = 0.2, dragging = false, moved = false;

    root.classList.add("is-ready");
    track.setAttribute("aria-roledescription", "carousel");
    items.forEach(function (it, i) {
      it.setAttribute("role", "group");
      it.setAttribute("aria-roledescription", "slide");
      it.setAttribute("aria-label", label + " " + (i + 1) + " of " + n);
    });

    // controls
    var chev = '<svg viewBox="0 0 9 14" aria-hidden="true" focusable="false"><path d="M1.5 1.5 7 7l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var ctrl = document.createElement("div");
    ctrl.className = "arc-ctrl";
    var html = '<button class="arc-btn arc-btn--prev" type="button" aria-label="Previous ' + label.toLowerCase() + '">' + chev + '</button><div class="arc-ticks">';
    for (var i = 0; i < n; i++) html += '<button class="arc-tick" type="button" aria-label="' + label + " " + (i + 1) + " of " + n + '"></button>';
    html += '</div><span class="arc-count" aria-hidden="true"></span><button class="arc-btn arc-btn--next" type="button" aria-label="Next ' + label.toLowerCase() + '">' + chev + '</button>';
    var auto = +root.getAttribute("data-auto") || 0;
    if (auto && !reduce.matches) {
      html += '<button class="arc-btn arc-btn--pause" type="button" aria-pressed="false" aria-label="Pause"><svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><g class="bars" fill="currentColor"><rect x="3" y="2" width="2.4" height="10" rx="1"/><rect x="8.6" y="2" width="2.4" height="10" rx="1"/></g><path class="play" d="M4 2.2v9.6L11.6 7Z" fill="currentColor"/></svg><svg class="arc-ring" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="23"/></svg></button>';
    }
    html += '<p class="vh" aria-live="polite"></p>';
    ctrl.innerHTML = html;
    root.appendChild(ctrl);
    var ticks = ctrl.querySelectorAll(".arc-tick");
    var count = ctrl.querySelector(".arc-count");
    var live = ctrl.querySelector("[aria-live]");

    function off(i) {
      var d = ((i - cur) % N + N) % N;
      return d > N / 2 ? d - N : d;
    }
    function render(instant) {
      all.forEach(function (el, i) {
        var d = off(i);
        var pos = d + drag / stepA;
        var jump = el._d != null && Math.abs(d - el._d) > 1.5;
        el.style.transition = instant || jump || dragging ? "none" : "";
        el.style.transform = "translateX(-50%) rotate(" + (pos * stepA).toFixed(4) + "rad)";
        var ap = Math.abs(pos);
        el.style.opacity = (ap <= 1 ? 1 - ap * 0.45 : Math.max(0, 0.55 * (1 - (ap - 1) / 0.6))).toFixed(3);
        el.style.zIndex = String(20 - Math.round(Math.abs(pos)));
        el.classList.toggle("is-active", d === 0);
        if (!el.hasAttribute("data-clone")) el.setAttribute("aria-hidden", d === 0 ? "false" : "true");
        el._d = d;
      });
      var logical = cur % n;
      ticks.forEach(function (t, j) { t.setAttribute("aria-current", String(j === logical)); });
      count.textContent = logical + 1 + " / " + n;
    }
    function measure() {
      var cs = getComputedStyle(root);
      R = parseFloat(cs.getPropertyValue("--arc-r")) || 1700;
      var gap = parseFloat(cs.getPropertyValue("--arc-gap")) || 28;
      all.forEach(function (el) { el.style.height = ""; });
      var w = all[0].offsetWidth, h = 0;
      all.forEach(function (el) { h = Math.max(h, el.offsetHeight); });
      all.forEach(function (el) { el.style.height = h + "px"; });
      stepA = (w + gap) / R;
      track.style.height = Math.ceil(h + R * (1 - Math.cos(stepA)) + 4) + "px";
      render(true);
    }
    // auto-turn hooks: a person moving it restarts the countdown
    var kick = function () {}, onState = function () {};
    function go(k, quiet) {
      cur = ((k % N) + N) % N;
      render();
      Sound.tick(0.09);
      if (!quiet) { live.textContent = label + " " + (cur % n + 1) + " of " + n; kick(); }
    }
    function nearest(j) {
      var best = cur, bd = Infinity;
      for (var i = 0; i < N; i++) if (i % n === j && Math.abs(off(i)) < bd) { bd = Math.abs(off(i)); best = i; }
      return best;
    }

    ctrl.querySelector(".arc-btn--prev").addEventListener("click", function () { go(cur - 1); });
    ctrl.querySelector(".arc-btn--next").addEventListener("click", function () { go(cur + 1); });
    ticks.forEach(function (t, j) { t.addEventListener("click", function () { go(nearest(j)); }); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
    });

    // drag / swipe
    var sx = 0, pid = null, lastStep = 0;
    track.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      sx = e.clientX; pid = e.pointerId; dragging = true; moved = false; lastStep = 0;
      onState();
    });
    track.addEventListener("pointermove", function (e) {
      if (!dragging || e.pointerId !== pid) return;
      var dx = e.clientX - sx;
      if (!moved && Math.abs(dx) > 6) {
        moved = true;
        try { track.setPointerCapture(pid); } catch (err) { /* ignore */ }
        root.classList.add("is-dragging");
      }
      if (moved) {
        drag = dx / R;
        var s = Math.round(-drag / stepA);
        if (s !== lastStep) { lastStep = s; Sound.tick(0.07); }
        render();
      }
    });
    function end() {
      if (!dragging) return;
      dragging = false;
      root.classList.remove("is-dragging");
      if (moved) {
        var s = Math.round(-drag / stepA);
        drag = 0;
        cur = ((cur + s) % N + N) % N;
        render();
        live.textContent = label + " " + (cur % n + 1) + " of " + n;
        kick();
      } else onState();
    }
    track.addEventListener("pointerup", end);
    track.addEventListener("pointercancel", end);
    // a click on a side card brings it to the middle; a drag is not a click
    track.addEventListener("click", function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; return; }
      var li = e.target.closest(".arc-track > li");
      if (!li) return;
      var d = off(all.indexOf(li));
      if (d !== 0) go(cur + d);
    }, true);

    // gentle auto-turn for quotes. It waits while a mouse rests on the cards,
    // while the cards have keyboard focus, off screen, or after Pause.
    // The red ring on the pause button shows the time to the next turn.
    if (auto && !reduce.matches) {
      var pauseBtn = ctrl.querySelector(".arc-btn--pause");
      var userPaused = false, hover = false, focus = false, visible = false;
      var left = auto, t0 = 0, timer = null, running = false;
      root.style.setProperty("--arc-auto", auto + "ms");
      var ok = function () { return !userPaused && !hover && !focus && visible && !dragging && !document.hidden; };
      var sync = function () {
        if (userPaused) {
          clearTimeout(timer); running = false; left = auto;
          root.classList.remove("is-turning", "is-held");
          return;
        }
        if (ok() && !running) {
          running = true; t0 = Date.now();
          root.classList.remove("is-held");
          if (!root.classList.contains("is-turning")) { void pauseBtn.offsetWidth; root.classList.add("is-turning"); }
          timer = setTimeout(fire, left);
        } else if (!ok() && running) {
          running = false; clearTimeout(timer);
          left = Math.max(0, left - (Date.now() - t0));
          root.classList.add("is-held");
        }
      };
      var restart = function () {
        clearTimeout(timer); running = false; left = auto;
        root.classList.remove("is-turning", "is-held");
        sync();
      };
      var fire = function () { running = false; go(cur + 1, true); restart(); };
      kick = restart; onState = sync;
      track.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { hover = true; sync(); } });
      track.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { hover = false; sync(); } });
      track.addEventListener("focusin", function (e) {
        var fv = false;
        try { fv = e.target.matches(":focus-visible"); } catch (err) { fv = true; }
        if (fv) { focus = true; sync(); }
      });
      track.addEventListener("focusout", function () { focus = false; sync(); });
      document.addEventListener("visibilitychange", sync);
      pauseBtn.addEventListener("click", function () {
        userPaused = !userPaused;
        pauseBtn.setAttribute("aria-pressed", String(userPaused));
        pauseBtn.setAttribute("aria-label", userPaused ? "Play" : "Pause");
        // Play turns to the next one straight away, so it clearly works
        if (!userPaused) go(cur + 1, true);
        restart();
      });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (es) { visible = es[0].isIntersecting; sync(); }, { threshold: 0.4 }).observe(root);
      } else { visible = true; sync(); }
    }

    var rt = null;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(measure, 120); });
    measure();
    // images and fonts can change the height once they load
    window.addEventListener("load", measure);
  }
  document.querySelectorAll(".arc").forEach(Arc);

  /* =========================================================
     Laptop lids. A tiny script in the page head adds "lids" to
     <html> on the first visit (and when motion is allowed), so the
     lids start folded before the first paint. Here we open them:
     the hero laptop at once, the others as they scroll into view.
     ========================================================= */
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function openLid(l, delay) {
    setTimeout(function () {
      l.classList.add("is-up");
      setTimeout(function () { Sound.tick(0.08); }, 420);
    }, delay || 0);
  }
  if (document.documentElement.classList.contains("lids")) {
    try { localStorage.setItem("cd-lid:" + location.pathname, "1"); } catch (e) { /* storage blocked */ }
    var lidIO = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
      var k = 0;
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        lidIO.unobserve(en.target);
        openLid(en.target, 150 + k++ * 120);
      });
    }, { rootMargin: "0px 0px -12% 0px" }) : null;
    document.querySelectorAll(".laptop[data-lid]").forEach(function (l) {
      if (l.classList.contains("laptop--fast") || !lidIO) requestAnimationFrame(function () { openLid(l, 120); });
      else if (l.closest("[hidden]")) l.classList.add("is-up");   // paged out: it opens when its page is shown
      else lidIO.observe(l);
    });
  }

  /* =========================================================
     Our work: a few sites at a time (3 / 2 / 1 by width).
     Next or Previous closes the lids, swaps the sites while they
     are shut, and opens them again once the new screenshots are
     decoded. Only the visible screenshots load with the page.
     ========================================================= */
  var siteList = document.getElementById("sites");
  if (siteList) (function () {
    var all = Array.prototype.slice.call(siteList.children);
    var total = all.length;
    var wide = window.matchMedia("(min-width: 1024px)"), mid = window.matchMedia("(min-width: 640px)");
    function per() { return wide.matches ? 3 : mid.matches ? 2 : 1; }
    var P = per(), start = 0, busy = false;
    if (total <= 1) return;

    var chev = '<svg viewBox="0 0 9 14" aria-hidden="true" focusable="false"><path d="M1.5 1.5 7 7l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var ctrl = document.createElement("div");
    ctrl.className = "sites-ctrl";
    ctrl.innerHTML = '<button class="arc-btn arc-btn--prev" type="button" aria-controls="sites" aria-label="Previous sites">' + chev + '</button>' +
      '<span class="sites-count" aria-hidden="true"></span>' +
      '<button class="arc-btn arc-btn--next" type="button" aria-controls="sites" aria-label="Next sites">' + chev + '</button>' +
      '<p class="vh" aria-live="polite"></p>';
    siteList.after(ctrl);
    var count = ctrl.querySelector(".sites-count"), live = ctrl.querySelector("[aria-live]");
    var prevB = ctrl.querySelector(".arc-btn--prev"), nextB = ctrl.querySelector(".arc-btn--next");

    function range(s) { var r = []; for (var i = s; i < Math.min(total, s + P); i++) r.push(i); return r; }
    function label(s) {
      var r = range(s), a = r[0] + 1, b = r[r.length - 1] + 1;
      return (a === b ? a : a + "–" + b) + " of " + total;
    }
    function show(s) {
      var r = range(s);
      all.forEach(function (li, i) { li.hidden = r.indexOf(i) < 0; });
      count.textContent = label(s);
      ctrl.hidden = total <= P;
    }
    function imgs(s) { return range(s).map(function (i) { return all[i].querySelector("img"); }).filter(Boolean); }
    function preload(s) {
      return Promise.all(imgs(s).map(function (img) {
        img.loading = "eager";
        return img.decode ? img.decode().catch(function () {}) : Promise.resolve();
      }));
    }
    function nextStart(dir) {
      var pages = Math.ceil(total / P), pg = Math.floor(start / P);
      return ((pg + dir + pages) % pages) * P;
    }
    function page(dir) {
      if (busy) return;
      busy = true;
      var to = nextStart(dir);
      var outgoing = range(start).map(function (i) { return all[i].querySelector(".laptop"); });
      var ready = preload(to);
      if (reduce.matches) {
        ready.then(function () { start = to; show(start); announce(); busy = false; });
        return;
      }
      outgoing.forEach(function (l, k) { setTimeout(function () { l.classList.add("is-shut"); Sound.tick(0.06); }, k * 80); });
      Promise.all([ready, wait(430 + (outgoing.length - 1) * 80)]).then(function () {
        outgoing.forEach(function (l) { l.classList.remove("is-shut"); });
        start = to;
        var incoming = range(start).map(function (i) { return all[i].querySelector(".laptop"); });
        incoming.forEach(function (l) { l.classList.add("is-shut", "is-up"); });
        show(start);
        void siteList.offsetWidth;    // let the shut state paint before opening
        incoming.forEach(function (l, k) {
          setTimeout(function () { l.classList.remove("is-shut"); setTimeout(function () { Sound.tick(0.08); }, 420); }, 60 + k * 80);
        });
        announce();
        setTimeout(function () { busy = false; }, 500 + incoming.length * 80);
      });
    }
    function announce() {
      live.textContent = "Showing " + label(start) + ": " + range(start).map(function (i) { return all[i].querySelector("h3").textContent; }).join(", ") + ".";
    }

    prevB.addEventListener("click", function () { page(-1); });
    nextB.addEventListener("click", function () { page(1); });
    // warm the next set when the pointer or focus heads for a button, or when the browser is idle
    [prevB, nextB].forEach(function (b, j) {
      var warm = function () { preload(nextStart(j ? 1 : -1)); };
      b.addEventListener("pointerenter", warm);
      b.addEventListener("focus", warm);
    });
    window.addEventListener("load", function () {
      (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(function () { preload(nextStart(1)); });
    });
    // swipe on touch screens
    var sx = null;
    siteList.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") sx = e.clientX; });
    siteList.addEventListener("pointerup", function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 50 && total > P) page(dx < 0 ? 1 : -1);
    });
    siteList.addEventListener("pointercancel", function () { sx = null; });
    [wide, mid].forEach(function (m) {
      m.addEventListener("change", function () { P = per(); start = Math.floor(start / P) * P; show(start); });
    });
    show(start);
  })();

  /* =========================================================
     Reveal on scroll: things below the fold rise in gently.
     ========================================================= */
  if ("IntersectionObserver" in window && !reduce.matches) {
    var sel = "main .section .head, .tile, .step, .way, .chips, .answer, .band-copy .wrap > *, .arc, .split > *, .checks li, .photo, .form, .devices";
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add("is-in");
        io.unobserve(el);
        setTimeout(function () { el.classList.remove("rv", "is-in"); el.style.removeProperty("--d"); }, 1600);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    var fold = window.innerHeight;
    document.querySelectorAll(sel).forEach(function (el) {
      if (el.closest(".hero--home") || el.getBoundingClientRect().top < fold) return;
      var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.matches(sel); });
      el.style.setProperty("--d", (Math.max(0, sibs.indexOf(el)) % 4) * 0.08 + "s");
      el.classList.add("rv");
      io.observe(el);
    });
  }

  /* ---- pick your problem: a radio group. One answer is always showing;
         arrow keys move between choices, like any radio group. ---- */
  var answer = document.querySelector(".answer");
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  if (answer && chips.length) (function () {
    var media = answer.querySelector(".answer-media img");
    var body = answer.querySelector(".answer-body");
    var needleMark = answer.querySelector(".pick-needle .pn");
    var needleDeg = 90;
    function fill(b) {
      var d = b.dataset;
      answer.querySelector("[data-a=said]").textContent = b.textContent.trim();
      answer.querySelector("[data-a=service]").textContent = d.service;
      answer.querySelector("[data-a=text]").textContent = d.text;
      var svc = answer.querySelector("[data-a=link]");
      svc.href = d.href;
      svc.querySelector("span").textContent = "About " + d.service.replace(/^[A-Z][a-z]/, function (m) { return m.toLowerCase(); });   // keeps SEO, POS
      answer.querySelector("[data-a=wa]").href = WA + encodeURIComponent("Hi Compass Digital, I'd like to talk about " + d.topic + ".");
    }
    function swapImage(src, alt) {
      if (!media || media.getAttribute("src") === src) return;
      var pre = new Image();
      pre.src = src;
      var show = function () { media.src = src; media.alt = alt; media.classList.remove("is-out"); };
      if (reduce.matches) { show(); return; }
      media.classList.add("is-out");
      setTimeout(function () { if (pre.complete) show(); else pre.onload = show; }, 250);
    }
    function pick(b, fromUser) {
      if (b.getAttribute("aria-checked") === "true") return;
      chips.forEach(function (c) {
        var on = c === b;
        c.setAttribute("aria-checked", String(on));
        c.tabIndex = on ? 0 : -1;
      });
      // the little needle swings the short way round to the choice's bearing
      var target = +b.dataset.deg, diff = ((target - needleDeg) % 360 + 540) % 360 - 180;
      needleDeg += diff;
      if (needleMark) needleMark.style.setProperty("--deg", needleDeg + "deg");
      if (reduce.matches) { fill(b); }
      else {
        body.classList.add("is-out");
        setTimeout(function () { fill(b); body.classList.remove("is-out"); }, 200);
      }
      swapImage(b.dataset.img, b.dataset.alt);
      // on phones the answer sits below the choices: bring it into view
      if (fromUser) {
        var r = answer.getBoundingClientRect();
        if (r.top > window.innerHeight - 160) answer.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
      }
    }
    chips.forEach(function (b, i) {
      b.addEventListener("click", function () { pick(b, true); });
      b.addEventListener("keydown", function (e) {
        var k = e.key, j = -1;
        if (k === "ArrowRight" || k === "ArrowDown") j = (i + 1) % chips.length;
        else if (k === "ArrowLeft" || k === "ArrowUp") j = (i - 1 + chips.length) % chips.length;
        else if (k === "Home") j = 0;
        else if (k === "End") j = chips.length - 1;
        if (j < 0) return;
        e.preventDefault();
        chips[j].focus();
        pick(chips[j], false);
        Sound.tick(0.08);
      });
    });
  })();

  /* ---- contact form (preview only: nothing is sent) ---- */
  var form = document.querySelector("form.form");
  if (form) {
    var topic = new URLSearchParams(location.search).get("topic");
    var sel2 = form.querySelector("select");
    if (topic && sel2) {
      Array.prototype.forEach.call(sel2.options, function (o) { if (o.value === topic) sel2.value = topic; });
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
      var summary = document.getElementById("form-errors");
      var bad = form.querySelectorAll('[aria-invalid="true"]');
      if (summary) {
        summary.textContent = bad.length
          ? bad.length + (bad.length === 1 ? " field needs" : " fields need") + " attention: " +
            Array.prototype.map.call(bad, function (f) { return f.labels[0].textContent; }).join(", ") + "."
          : "";
      }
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
