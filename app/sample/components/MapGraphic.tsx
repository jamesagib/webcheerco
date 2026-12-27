import s from "../sample.module.css";

// A hand-drawn stand-in for a map: an abstract street grid and a pin.
// No real streets, no tiles, no third-party embed.
export function MapGraphic() {
  return (
    <svg className={s.map} viewBox="0 0 400 240" aria-hidden focusable={false} preserveAspectRatio="xMidYMid slice">
      <rect className={s.mapLand} width="400" height="240" />
      <rect className={s.mapPark} x="262" y="24" width="96" height="70" rx="6" />
      <g className={s.mapRoad} fill="none" strokeLinecap="round">
        <path strokeWidth="14" d="M-10 150H410M150 -10V250" />
        <path strokeWidth="8" d="M-10 60H410M-10 206H410M56 -10V250M244 -10V250M330 100V250" />
        <path strokeWidth="8" d="M150 150L300 -10" />
      </g>
      <ellipse className={s.mapShadow} cx="196" cy="128" rx="12" ry="4" />
      <path className={s.mapPin} d="M196 126c-9-11-16-19-16-28a16 16 0 0 1 32 0c0 9-7 17-16 28z" />
      <circle className={s.mapPinDot} cx="196" cy="98" r="5.500" />
    </svg>
  );
}
