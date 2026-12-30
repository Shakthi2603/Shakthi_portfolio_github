// Simple line icons, all drawn on a 24 by 24 grid.
const PATHS = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  back: "M19 12H5m6-6-6 6 6 6",
  out: "M7 17 17 7M8 7h9v9",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4.5 4.5",
  layout: "M4 5h16v14H4zM4 10h16M10 10v9",
  chart: "M4 20h16M7 16v-5m5 5V6m5 10v-7",
  play: "M8 5.5v13l10-6.5z",
  check: "m5 12.5 4.5 4.5L19 7.5",
  code: "m8.5 7-5 5 5 5m7-10 5 5-5 5",
  plus: "M12 5v14M5 12h14",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  person: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 21a7.5 7.5 0 0 1 15 0",
  journey: "M3 17c4 0 4-10 9-10s4 6 9 3M3 17v.01M12 7v.01M21 10v.01",
  frames: "M3 6h8v6H3zM13 6h8v6h-8zM3 16h8m2 0h8",
  flow: "M4 4h7v5H4zM16.5 13l4 4-4 4-4-4zM7.5 9v8h5",
  wire: "M4 4h16v16H4zM4 4l16 16M20 4 4 20",
  layers: "m12 3 9 5-9 5-9-5zM3 13l9 5 9-5",
  drop: "M12 3c4 5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2-6 6-11Z",
  type: "M5 7V4h14v3M12 4v16m-3 0h6",
  phone: "M7 3h10v18H7zM11 18h2",
  parts: "m12 2.5 4 4-4 4-4-4zM12 13.5l4 4-4 4-4-4zM6 8.5l3.5 3.5L6 15.5 2.5 12zM18 8.5l3.5 3.5-3.5 3.5-3.5-3.5z",
  tap: "M9 11V5a2 2 0 0 1 4 0v6m0-1a2 2 0 0 1 4 0v1a2 2 0 0 1 3 1.5V16a5 5 0 0 1-5 5h-2c-2 0-3.5-1-4.5-2.5L5 14.5a1.7 1.7 0 0 1 2.7-2L9 14",
  linkedin: "M4 4h16v16H4zM8 11v5m0-8v.01M12 16v-5m0 2.2c.6-2.6 4-2.8 4 .3V16",
};

export default function Icon({ name, className = "s-icon" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
