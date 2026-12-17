"use client";

import { useEffect, useRef } from "react";
import s from "./HeroCompass.module.css";

/**
 * The one restrained immersive moment (step 154.5, DESIGN.md ## Motion):
 * the hero compass on the home page only.
 *
 * The red needle points at the visitor's pointer from anywhere on the page,
 * swings past a little and settles, always the short way round (a damped
 * spring: stiffness K=30, ~0.9 Hz, damping C). When the pointer leaves or the
 * compass scrolls out of view the needle returns to north; the outer dial
 * rotates slowly as the hero scrolls. On a touch device with an orientation
 * sensor it points at real (true) north, and a "Point it at real north" button
 * requests sensor permission (iOS). A finger acts like the pointer while down.
 *
 * Only transform (rotate) is animated, so there is no layout shift; the home
 * page reserves the compass's square space, so CLS stays 0. The loop runs only
 * while in view (IntersectionObserver). Under prefers-reduced-motion the needle
 * jumps straight to the angle with no swing and the dial does not spin.
 *
 * Ported from the approved preview (design-preview/js/site.js); the preview's
 * sound effect is a preview-only feature and is not shipped.
 */

const DEG = Math.PI / 180;

/** 72 ticks, one every 5°; N/E/S/W are the long "major" ticks. */
const TICKS = Array.from({ length: 72 }, (_, i) => {
  const a = i * 5 * DEG;
  const major = i % 18 === 0;
  const rOuter = 190;
  const rInner = major ? 172 : 184;
  return {
    major,
    x1: (200 + rOuter * Math.sin(a)).toFixed(1),
    y1: (200 - rOuter * Math.cos(a)).toFixed(1),
    x2: (200 + rInner * Math.sin(a)).toFixed(1),
    y2: (200 - rInner * Math.cos(a)).toFixed(1),
  };
});

export function HeroCompass() {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const bezelRef = useRef<SVGGElement>(null);
  const hintRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const needle = needleRef.current;
    const bezel = bezelRef.current;
    const hint = hintRef.current;
    if (!svg || !needle || !bezel) return;

    const cleanups: Array<() => void> = [];
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = mq.matches;

    const K = 30; // stiffness per unit field (~0.9 Hz in Earth's field)
    const C = 3.6; // damping from the liquid
    const FOLLOW = 2; // how firmly it follows the pointer vs north's pull

    let th = reduced ? 0 : -58 * DEG; // needle angle, clockwise from top
    let om = 0; // angular speed (rad/s)
    let north = 0; // where north is on screen
    let pointer: { x: number; y: number } | null = null;
    let running = false;
    let last: number | null = null;
    let still = 0;
    let inView = true;
    let raf = 0;

    const draw = () => {
      needle.style.transform = `rotate(${(th / DEG).toFixed(2)}deg)`;
    };
    draw();

    const field = () => {
      if (pointer && inView) {
        const r = svg.getBoundingClientRect();
        const dx = pointer.x - (r.left + r.width / 2);
        const dy = pointer.y - (r.top + r.height / 2);
        // right on the hub there is no direction to point in: keep north
        if (dx * dx + dy * dy > 64) {
          return { a: Math.atan2(dx, -dy), s: FOLLOW };
        }
      }
      return { a: north, s: 1 };
    };

    const step = (t: number) => {
      if (last === null) last = t;
      const dt = Math.min((t - last) / 1000, 1 / 20);
      last = t;
      const f = field();
      const n = Math.max(1, Math.ceil(dt / 0.006));
      const h = dt / n;
      for (let i = 0; i < n; i++) {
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
    };

    const wake = () => {
      // reduced motion: jump straight to the angle. Off screen: settle on
      // north, unseen.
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
    };

    // --- pointer: follow it anywhere in the window; a finger only while down
    const onMove = (e: PointerEvent) => {
      if (!e.isPrimary) return;
      pointer = { x: e.clientX, y: e.clientY };
      wake();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        pointer = { x: e.clientX, y: e.clientY };
        wake();
      }
    };
    const drop = (e?: PointerEvent) => {
      if (!e || e.pointerType !== "mouse") {
        pointer = null;
        wake();
      }
    };
    const onMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        pointer = null;
        wake();
      }
    };
    const onBlur = () => {
      pointer = null;
      wake();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", drop, { passive: true });
    window.addEventListener("pointercancel", drop, { passive: true });
    document.addEventListener("mouseout", onMouseOut);
    window.addEventListener("blur", onBlur);

    // --- in-view: pause the loop off screen, return to north
    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((es) => {
        const entry = es[0];
        if (entry) inView = entry.isIntersecting;
        wake();
      });
      io.observe(svg);
    }

    // --- scroll turns the bezel slowly and jostles the needle (motion only)
    const onScroll = () => {
      if (reduced || !inView) return;
      const y = window.scrollY || window.pageYOffset || 0;
      bezel.style.transform = `rotate(${(-y / 12.5).toFixed(2)}deg)`;
      wake();
    };
    const onClick = () => {
      if (reduced) return;
      om += (Math.random() < 0.5 ? -1 : 1) * (5 + Math.random() * 3);
      wake();
    };
    if (!reduced) {
      window.addEventListener("scroll", onScroll, { passive: true });
      svg.addEventListener("click", onClick);
      const kick = window.setTimeout(wake, 350);
      // ensure the kick timer is cleared on unmount
      cleanups.push(() => window.clearTimeout(kick));
    }

    // --- real north from the phone's compass sensor, when there is one
    const setHeading = (h: number) => {
      if (typeof h !== "number" || isNaN(h)) return;
      const anyScreen = screen as Screen & { orientation?: { angle: number } };
      const sa =
        (anyScreen.orientation && anyScreen.orientation.angle) ||
        (window as Window & { orientation?: number }).orientation ||
        0;
      north = -(h + sa) * DEG;
      wake();
    };
    const onAbsolute = (e: DeviceOrientationEvent) => {
      if (e.absolute !== false && e.alpha != null) setHeading(360 - e.alpha);
    };
    const onWebkit = (e: DeviceOrientationEvent) => {
      const h = (e as DeviceOrientationEvent & { webkitCompassHeading?: number })
        .webkitCompassHeading;
      if (typeof h === "number" && h >= 0) setHeading(h);
    };
    let onHintClick: (() => void) | null = null;
    const w = window as unknown as {
      DeviceOrientationEvent?: {
        requestPermission?: () => Promise<PermissionState>;
      };
      matchMedia(q: string): MediaQueryList;
      addEventListener(type: string, cb: EventListener): void;
    };
    // Real (true) north needs the motion sensors. The site's Permissions-Policy
    // switches accelerometer/gyroscope/magnetometer off by default (see
    // docs/security.md), and registering an orientation listener while they are
    // blocked logs a policy violation. So only reach for the sensor when the
    // policy allows it; the pointer-following needle works regardless. Enabling
    // real north later means allowing those three features (self) in the header.
    const fp = (document as unknown as {
      featurePolicy?: { allowsFeature(name: string): boolean };
    }).featurePolicy;
    const sensorsAllowed =
      !fp ||
      typeof fp.allowsFeature !== "function" ||
      (fp.allowsFeature("accelerometer") && fp.allowsFeature("gyroscope"));
    const DOE = w.DeviceOrientationEvent;
    if (sensorsAllowed && "ondeviceorientationabsolute" in window) {
      w.addEventListener("deviceorientationabsolute", onAbsolute as EventListener);
    } else if (sensorsAllowed && DOE) {
      if (typeof DOE.requestPermission === "function") {
        const requestPermission = DOE.requestPermission;
        // iPhone and iPad ask first; offer it only on touch screens
        if (hint && w.matchMedia("(pointer: coarse)").matches) {
          hint.hidden = false;
          onHintClick = () => {
            requestPermission()
              .then((state) => {
                if (state === "granted") {
                  w.addEventListener(
                    "deviceorientation",
                    onWebkit as EventListener,
                  );
                  hint.hidden = true;
                }
              })
              .catch(() => {
                hint.hidden = true;
              });
          };
          hint.addEventListener("click", onHintClick);
        }
      } else {
        w.addEventListener("deviceorientation", onWebkit as EventListener);
      }
    }

    // --- react to a change in the reduced-motion preference
    const onMqChange = () => {
      reduced = mq.matches;
      if (reduced) bezel.style.transform = "";
      wake();
    };
    mq.addEventListener("change", onMqChange);

    const cleanupAll = () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", drop);
      window.removeEventListener("pointercancel", drop);
      document.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("scroll", onScroll);
      svg.removeEventListener("click", onClick);
      window.removeEventListener(
        "deviceorientationabsolute",
        onAbsolute as EventListener,
      );
      window.removeEventListener("deviceorientation", onWebkit as EventListener);
      if (hint && onHintClick) hint.removeEventListener("click", onHintClick);
      mq.removeEventListener("change", onMqChange);
      io?.disconnect();
      cleanups.forEach((fn) => fn());
    };

    return cleanupAll;
  }, []);

  return (
    <div className={s.compass} ref={rootRef}>
      <svg
        ref={svgRef}
        viewBox="0 0 400 400"
        role="img"
        aria-label="A compass; its red needle points north."
      >
        <circle className={s.ring} cx="200" cy="200" r="190" />
        <circle className={s.ringIn} cx="200" cy="200" r="150" />
        <g className={s.bezel} ref={bezelRef}>
          <g className={s.ticks}>
            {TICKS.map((t, i) => (
              <line
                key={i}
                className={t.major ? s.major : undefined}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
              />
            ))}
          </g>
          <text className={`${s.cardinal} ${s.cardinalN}`} x="200" y="45" textAnchor="middle">
            N
          </text>
          <text className={s.cardinal} x="357" y="205" textAnchor="middle">
            E
          </text>
          <text className={s.cardinal} x="200" y="365" textAnchor="middle">
            S
          </text>
          <text className={s.cardinal} x="43" y="205" textAnchor="middle">
            W
          </text>
        </g>
        <g className={s.needle} ref={needleRef}>
          <polygon className={s.north} points="200,74 205.5,200 194.5,200" />
          <polygon className={s.south} points="200,326 205.5,200 194.5,200" />
        </g>
        <circle className={s.hub} cx="200" cy="200" r="5" />
      </svg>
      <button className={s.hint} type="button" hidden ref={hintRef}>
        Point it at real north
      </button>
    </div>
  );
}
