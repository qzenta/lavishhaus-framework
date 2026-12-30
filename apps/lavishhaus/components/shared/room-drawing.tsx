import type { ReactNode } from "react";

import type { Plan, PlanInput } from "@/lib/fit";

const names = { bed: "bed", dining: "dining table", sofa: "sofa", tv: "TV wall unit", island: "kitchen island" };

function Bed({ w, d }: { w: number; d: number }) {
  const head = Math.min(12, d * 0.08);
  const pillow = (w - 12 * 3) / 2;
  return (
    <>
      <rect width={w} height={d} fill="#f8f0e2" />
      <rect width={w} height={head} fill="#8a5a3c" />
      {pillow > 15 ? (
        <>
          <rect x={12} y={head + 6} width={pillow} height={32} rx={6} fill="#e3d3b9" />
          <rect x={24 + pillow} y={head + 6} width={pillow} height={32} rx={6} fill="#e3d3b9" />
        </>
      ) : null}
      <rect y={d * 0.42} width={w} height={d * 0.58} fill="#d5bf9e" />
      <rect y={d * 0.42} width={w} height={d * 0.06} fill="#e3d3b9" />
    </>
  );
}

function Sofa({ w, d }: { w: number; d: number }) {
  const arm = Math.min(20, w * 0.12);
  const back = d * 0.26;
  const seats = Math.max(1, Math.round((w - arm * 2) / 75));
  const seat = (w - arm * 2) / seats;
  return (
    <>
      <rect width={w} height={d} rx={8} fill="#8a5a3c" />
      {Array.from({ length: seats }, (_, i) => (
        <rect key={i} x={arm + i * seat + 1.5} y={back} width={seat - 3} height={d - back - 4} rx={5} fill="#c79c74" />
      ))}
    </>
  );
}

function Tv({ w, d }: { w: number; d: number }) {
  const screen = Math.min(w * 0.6, 160);
  return (
    <>
      <rect width={w} height={d} fill="#8a5a3c" />
      <rect x={(w - screen) / 2} y={d * 0.3} width={screen} height={Math.max(5, d * 0.16)} fill="#1c1a18" />
      <rect y={d - 4} width={w} height={4} fill="#d7ae6b" />
    </>
  );
}

function Seats({ w, d, sides }: { w: number; d: number; sides: "both" | "one" }) {
  const count = Math.min(12, Math.max(1, Math.floor(w / 60)));
  const step = w / count;
  return Array.from({ length: count }, (_, i) => (
    <g key={i} fill="#c79c74">
      {sides === "both" ? <rect x={step * (i + 0.5) - 21} y={-34} width={42} height={42} rx={8} /> : null}
      <rect x={step * (i + 0.5) - 21} y={d - 8} width={42} height={42} rx={8} />
    </g>
  ));
}

function Table({ w, d, sides }: { w: number; d: number; sides: "both" | "one" }) {
  return (
    <>
      <Seats w={w} d={d} sides={sides} />
      <rect width={w} height={d} rx={sides === "both" ? Math.min(w, d) * 0.18 : 0} fill="#f8f0e2" stroke="#8a5a3c" strokeWidth={4} />
    </>
  );
}

/** The room from above, to scale, with the walking space marked. */
export function RoomDrawing({ input, plan }: { input: PlanInput; plan: Plan }) {
  const { type, roomWidth: W, roomLength: L, width: w, depth: d, opposite = 0 } = input;
  const font = Math.max(W, L) * 0.042;
  const pad = font * 2.2;
  const fits = plan.checks.every((c) => c.gap >= 0);

  const span = (x1: number, y1: number, x2: number, y2: number, gap: number): ReactNode => {
    if (gap < 1) return null;
    const cx = (x1 + x2) / 2;
    const cy = (y1 + y2) / 2;
    const label = `${gap}`;
    const boxW = font * (label.length * 0.62 + 0.7);
    return (
      <g key={`${x1}-${y1}`}>
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3a2b21" strokeWidth={font * 0.12} strokeDasharray={`${font * 0.3} ${font * 0.2}`} />
        <rect x={cx - boxW / 2} y={cy - font * 0.72} width={boxW} height={font * 1.44} fill="#3a2b21" />
        <text x={cx} y={cy + font * 0.36} fontSize={font} fontWeight={600} textAnchor="middle" fill="#fbfaf6">
          {label}
        </text>
      </g>
    );
  };

  const middleX = plan.x + w / 2;
  const middleY = plan.y + d / 2;
  const description = `Your room from above, ${W} by ${L} cm, with a ${w} by ${d} cm ${names[type]}. ${plan.checks
    .filter((c) => c.gap >= 0)
    .map((c) => `${c.label}: ${c.gap} cm.`)
    .join(" ")}`;

  return (
    <figure>
      <svg
        viewBox={`${-pad} ${-pad} ${W + pad * 1.4} ${L + pad * 1.4}`}
        role="img"
        aria-label={description}
        className="mx-auto block max-h-[60vh] w-full lg:max-h-[34rem]"
      >
        <defs>
          <pattern id="floor" width={60} height={18} patternUnits="userSpaceOnUse">
            <rect width={60} height={18} fill="#e3d3b9" />
            <path d="M0 0H60M0 9H60M20 0V9M45 9V18" stroke="#cdb791" strokeWidth={0.8} />
          </pattern>
        </defs>
        <rect width={W} height={L} fill="url(#floor)" stroke="#fbfaf6" strokeWidth={font * 0.3} />
        <text x={W / 2} y={-font * 0.7} fontSize={font} textAnchor="middle" fill="#f8f0e2">
          {W} cm
        </text>
        <text transform={`translate(${-font * 0.7} ${L / 2}) rotate(-90)`} fontSize={font} textAnchor="middle" fill="#f8f0e2">
          {L} cm
        </text>
        {opposite && opposite < L ? (
          <rect x={W * 0.18} y={L - opposite} width={W * 0.64} height={opposite} fill="#b59f7d" stroke="#8a7350" strokeWidth={2} strokeDasharray="8 6" />
        ) : null}
        <g transform={`translate(${plan.x} ${plan.y})`} opacity={fits ? 1 : 0.8}>
          {type === "bed" ? <Bed w={w} d={d} /> : null}
          {type === "sofa" ? <Sofa w={w} d={d} /> : null}
          {type === "tv" ? <Tv w={w} d={d} /> : null}
          {type === "dining" ? <Table w={w} d={d} sides="both" /> : null}
          {type === "island" ? <Table w={w} d={d} sides="one" /> : null}
          {fits ? null : <rect width={w} height={d} fill="none" stroke="#d8553f" strokeWidth={font * 0.35} />}
        </g>
        {span(0, middleY, plan.x, middleY, plan.left)}
        {span(plan.x + w, middleY, W, middleY, plan.right)}
        {span(middleX, 0, middleX, plan.y, plan.top)}
        {span(middleX, plan.y + d, middleX, L - opposite, plan.bottom - opposite)}
      </svg>
      <figcaption className="mt-2 text-center text-xs text-ivory/75">Drawn to scale from above. Sizes in centimetres.</figcaption>
    </figure>
  );
}
