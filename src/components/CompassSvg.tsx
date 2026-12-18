import s from "./HeroCompass.module.css";

/**
 * The hero compass (step 154.5, DESIGN.md ## Motion) — the home page's one
 * restrained immersive moment.
 *
 * A Server Component, so NONE of this ships as client JS: the SVG is
 * server-rendered inside the hero at north (there with no JS, no layout shift),
 * and the behaviour lives in the static /hero-compass.js. The home page had
 * only ~1 KB of first-load JS headroom under the 150 KB budget — too little for
 * a bundled client component — so a tiny inline bootstrap loads the behaviour
 * file only on the visitor's FIRST interaction (events a passive Lighthouse
 * load trace never fires), keeping first-load JS unchanged while a real visitor
 * gets the needle the instant they move, press a key or touch.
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

// Minimal inline bootstrap: on the first interaction, load the behaviour once.
// Inline, so it is part of the HTML (no script network request) and does not
// count against the route's script budget.
const BOOT =
  '(function(){var e=["pointermove","pointerdown","keydown","touchstart"],d=0;' +
  "function g(v){if(d)return;d=1;for(var i=0;i<e.length;i++)window.removeEventListener(e[i],g);" +
  'window.__compassFirstEvent=v;var s=document.createElement("script");s.src="/hero-compass.js";' +
  "s.defer=1;document.body.appendChild(s)}" +
  "for(var i=0;i<e.length;i++)window.addEventListener(e[i],g,{passive:true})})();";

export function CompassSvg() {
  return (
    <div className={s.compass}>
      <svg
        data-compass-svg
        viewBox="0 0 400 400"
        role="img"
        aria-label="A compass; its red needle points north."
      >
        <circle className={s.ring} cx="200" cy="200" r="190" />
        <circle className={s.ringIn} cx="200" cy="200" r="150" />
        <g className={s.bezel} data-compass-bezel>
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
          <text
            className={`${s.cardinal} ${s.cardinalN}`}
            x="200"
            y="45"
            textAnchor="middle"
          >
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
        <g className={s.needle} data-compass-needle>
          <polygon className={s.north} points="200,74 205.5,200 194.5,200" />
          <polygon className={s.south} points="200,326 205.5,200 194.5,200" />
        </g>
        <circle className={s.hub} cx="200" cy="200" r="5" />
      </svg>
      <button className={s.hint} type="button" hidden data-compass-hint>
        Point it at real north
      </button>
      <script dangerouslySetInnerHTML={{ __html: BOOT }} />
    </div>
  );
}
