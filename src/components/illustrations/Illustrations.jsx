import { useId } from "react";

/*
 * Glossy, monochrome-blue 3D illustrations drawn in isometric SVG.
 * Every shape is built from extruded boxes so the set shares one light source:
 * light top faces, mid-blue left faces, deep-blue right faces.
 */

const C = 0.866;
const proj = (x, y, z) => [(x - y) * C, (x + y) * 0.5 - z];
const pts = (...list) => list.map(([x, y, z]) => proj(x, y, z).map((n) => n.toFixed(1)).join(",")).join(" ");

function useIso() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const u = (k) => `url(#${id}${k})`;
  const g = { top: u("t"), left: u("l"), right: u("r"), glass: u("g"), page: u("p"), soft: u("b") };
  const defs = (
    <defs>
      <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#d4dcff" />
        <stop offset="1" stopColor="#8a9eff" />
      </linearGradient>
      <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7189ff" />
        <stop offset="1" stopColor="#3f5af5" />
      </linearGradient>
      <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3b54ea" />
        <stop offset="1" stopColor="#1d30b5" />
      </linearGradient>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2b3fcf" />
        <stop offset="0.55" stopColor="#1a2a9e" />
        <stop offset="1" stopColor="#3550f0" />
      </linearGradient>
      <linearGradient id={`${id}p`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f1f4ff" />
        <stop offset="1" stopColor="#bcc8ff" />
      </linearGradient>
      <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="7" />
      </filter>
    </defs>
  );
  return { g, defs };
}

/** One extruded box. Faces: top (lightest), left (y+d plane), right (x+w plane). */
function Box({ x = 0, y = 0, z = 0, w, d, h, g, top, left, right }) {
  const X = x + w, Y = y + d, Z = z + h;
  return (
    <g>
      <polygon points={pts([x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z])} fill={left ?? g.left} />
      <polygon points={pts([X, y, Z], [X, Y, Z], [X, Y, z], [X, y, z])} fill={right ?? g.right} />
      <polygon points={pts([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} fill={top ?? g.top} />
      {/* glossy rim on the near top edges */}
      <polyline points={pts([x, Y, Z], [X, Y, Z], [X, y, Z])} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1" strokeLinejoin="round" />
    </g>
  );
}

/** Flat quad lying on a face; pass four 3D points. */
const Quad = ({ p, ...rest }) => <polygon points={pts(...p)} {...rest} />;

/** Circle drawn on the y = const plane (a left face), as a projected polygon. */
function FaceCircle({ cx, y, cz, r, ...rest }) {
  const list = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    return [cx + Math.cos(a) * r, y, cz + Math.sin(a) * r];
  });
  return <polygon points={pts(...list)} {...rest} />;
}

function Frame({ vb, children, className = "", shadow = [0, 40, 90, 22] }) {
  const { g, defs } = useIso();
  const [sx, sy, rx, ry] = shadow;
  return (
    <svg viewBox={vb} preserveAspectRatio="xMidYMax meet" className={`h-full w-full overflow-visible ${className}`} aria-hidden="true" focusable="false">
      {defs}
      <ellipse cx={sx} cy={sy} rx={rx} ry={ry} fill="#0f1c8a" opacity="0.35" filter={g.soft} />
      {children(g)}
    </svg>
  );
}

/* ------------------------------------------------------------------ */

export function LaptopIllo(props) {
  return (
    <Frame vb="-100 -135 200 195" shadow={[0, 40, 85, 20]} {...props}>
      {(g) => (
        <>
          {/* screen */}
          <Box g={g} x={-50} y={-40} z={6} w={100} d={5} h={74} />
          <Quad p={[[-44, -35, 14], [44, -35, 14], [44, -35, 74], [-44, -35, 74]]} fill={g.glass} />
          <Quad p={[[-44, -35, 60], [-10, -35, 74], [8, -35, 74], [-44, -35, 48]]} fill="#fff" opacity="0.14" />
          <Quad p={[[-34, -35, 56], [6, -35, 56], [6, -35, 62], [-34, -35, 62]]} fill="#8fa2ff" opacity="0.8" />
          <Quad p={[[-34, -35, 42], [24, -35, 42], [24, -35, 46], [-34, -35, 46]]} fill="#8fa2ff" opacity="0.45" />
          <Quad p={[[-34, -35, 32], [14, -35, 32], [14, -35, 36], [-34, -35, 36]]} fill="#8fa2ff" opacity="0.45" />
          {/* base */}
          <Box g={g} x={-50} y={-34} w={100} d={70} h={6} />
          <Quad p={[[-42, -26, 6], [42, -26, 6], [42, 10, 6], [-42, 10, 6]]} fill="#6f86ff" opacity="0.55" />
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 10 }).map((__, c) => {
              const x = -40 + c * 8.2, y = -24 + r * 8.6;
              return <Quad key={`${r}-${c}`} p={[[x, y, 6.2], [x + 6.4, y, 6.2], [x + 6.4, y + 6.6, 6.2], [x, y + 6.6, 6.2]]} fill="#e2e8ff" opacity="0.75" />;
            })
          )}
          <Quad p={[[-14, 16, 6.2], [14, 16, 6.2], [14, 30, 6.2], [-14, 30, 6.2]]} fill="#9db0ff" opacity="0.7" />
        </>
      )}
    </Frame>
  );
}

export function ServerIllo(props) {
  return (
    <Frame vb="-95 -140 190 195" shadow={[0, 36, 75, 18]} {...props}>
      {(g) => (
        <>
          {[0, 30, 60].map((z) => (
            <g key={z}>
              <Box g={g} x={-40} y={-30} z={z} w={80} d={60} h={26} />
              {[-30, -21, -12, -3].map((x) => (
                <Quad key={x} p={[[x, 30, z + 6], [x + 5, 30, z + 6], [x + 5, 30, z + 20], [x, 30, z + 20]]} fill="#1f33b8" opacity="0.6" />
              ))}
              <Quad p={[[10, 30, z + 11], [30, 30, z + 11], [30, 30, z + 15], [10, 30, z + 15]]} fill="#a8b7ff" />
              <FaceCircle cx={34} y={30} cz={z + 13} r={2.4} fill="#7ef0ff" />
              <Quad p={[[40, -22, z + 10], [40, 20, z + 10], [40, 20, z + 16], [40, -22, z + 16]]} fill="#4a63f7" opacity="0.8" />
            </g>
          ))}
        </>
      )}
    </Frame>
  );
}

export function CameraIllo(props) {
  return (
    <Frame vb="-95 -150 190 185" shadow={[0, 20, 70, 16]} {...props}>
      {(g) => (
        <>
          {/* wall plate + arm */}
          <Box g={g} x={-14} y={-62} z={34} w={34} d={8} h={58} />
          <Box g={g} x={-2} y={-54} z={58} w={10} d={30} h={9} />
          {/* body */}
          <Box g={g} x={-24} y={-28} z={44} w={44} d={82} h={34} />
          {/* hood */}
          <Box g={g} x={-27} y={-32} z={78} w={50} d={94} h={5} />
          {/* lens */}
          <FaceCircle cx={-2} y={54} cz={61} r={13} fill="#1d30b5" />
          <FaceCircle cx={-2} y={54} cz={61} r={9.5} fill={g.glass} />
          <FaceCircle cx={-5} y={54} cz={64} r={3.2} fill="#fff" opacity="0.7" />
          <FaceCircle cx={14} y={54} cz={70} r={1.8} fill="#7ef0ff" />
        </>
      )}
    </Frame>
  );
}

export function NetworkIllo(props) {
  const sats = [[-11, -84], [-84, -11], [62, -11], [-11, 62]];
  return (
    <Frame vb="-105 -95 210 160" shadow={[0, 30, 95, 24]} {...props}>
      {(g) => (
        <>
          <Box g={g} x={-4} y={-62} z={6} w={8} d={42} h={7} />
          <Box g={g} x={-62} y={-4} z={6} w={42} d={8} h={7} />
          {sats.slice(0, 2).map(([x, y]) => <Box key={`${x}${y}`} g={g} x={x} y={y} w={22} d={22} h={22} />)}
          <Box g={g} x={-22} y={-22} w={44} d={44} h={44} />
          <Quad p={[[-12, 22, 14], [12, 22, 14], [12, 22, 18], [-12, 22, 18]]} fill="#a8b7ff" />
          <FaceCircle cx={-14} y={22} cz={32} r={2.6} fill="#7ef0ff" />
          <FaceCircle cx={-6} y={22} cz={32} r={2.6} fill="#7ef0ff" opacity="0.7" />
          <Box g={g} x={22} y={-4} z={6} w={40} d={8} h={7} />
          <Box g={g} x={-4} y={22} z={6} w={8} d={40} h={7} />
          {sats.slice(2).map(([x, y]) => <Box key={`${x}${y}`} g={g} x={x} y={y} w={22} d={22} h={22} />)}
        </>
      )}
    </Frame>
  );
}

export function AccessoriesIllo(props) {
  return (
    <Frame vb="-95 -90 190 150" shadow={[0, 30, 85, 20]} {...props}>
      {(g) => (
        <>
          <Box g={g} x={-66} y={-28} w={96} d={44} h={7} />
          {Array.from({ length: 3 }).map((_, r) =>
            Array.from({ length: 8 }).map((__, c) => (
              <Box key={`${r}-${c}`} g={g} x={-61 + c * 11.2} y={-23 + r * 12.4} z={7} w={8.6} d={9.4} h={3} />
            ))
          )}
          <Box g={g} x={44} y={-8} w={22} d={34} h={13} />
          <Quad p={[[55, -8, 13], [55.6, -8, 13], [55.6, 6, 13], [55, 6, 13]]} fill="#3b54ea" />
          <FaceCircle cx={50} y={26} cz={7} r={1.6} fill="#7ef0ff" />
        </>
      )}
    </Frame>
  );
}

export function BuildingIllo(props) {
  const rows = [12, 26, 40, 54, 68, 82, 96];
  return (
    <Frame vb="-85 -165 170 225" shadow={[0, 38, 75, 18]} {...props}>
      {(g) => (
        <>
          <Box g={g} x={-34} y={-34} w={50} d={50} h={112} />
          {rows.map((z) =>
            [-28, -16, -4, 8].map((x) => (
              <Quad key={`l${z}${x}`} p={[[x, 16, z], [x + 7, 16, z], [x + 7, 16, z + 8], [x, 16, z + 8]]} fill="#c9d3ff" opacity="0.55" />
            ))
          )}
          {rows.map((z) =>
            [-28, -16, -4, 8].map((y) => (
              <Quad key={`r${z}${y}`} p={[[16, y, z], [16, y + 7, z], [16, y + 7, z + 8], [16, y, z + 8]]} fill="#8fa2ff" opacity="0.4" />
            ))
          )}
          <Box g={g} x={22} y={-8} w={36} d={40} h={56} />
          {[10, 24, 38].map((z) =>
            [28, 40].map((x) => (
              <Quad key={`s${z}${x}`} p={[[x, 32, z], [x + 7, 32, z], [x + 7, 32, z + 8], [x, 32, z + 8]]} fill="#c9d3ff" opacity="0.55" />
            ))
          )}
        </>
      )}
    </Frame>
  );
}

export function HealthIllo(props) {
  return (
    <Frame vb="-85 -140 170 185" shadow={[0, 30, 70, 16]} {...props}>
      {(g) => (
        <>
          <Box g={g} x={-52} y={-15} z={36} w={37} d={30} h={30} />
          <Box g={g} x={-15} y={-15} w={30} d={30} h={102} />
          <Box g={g} x={15} y={-15} z={36} w={37} d={30} h={30} />
          <Quad p={[[-10, 15, 90], [-2, 15, 98], [-2, 15, 70], [-10, 15, 62]]} fill="#fff" opacity="0.18" />
        </>
      )}
    </Frame>
  );
}

export function BooksIllo(props) {
  const book = (g, x, y, z, w, d, h) => (
    <g>
      <Box g={g} x={x} y={y} z={z} w={w} d={d} h={h} right={g.page} />
      {[0.35, 0.65].map((f) => (
        <Quad key={f} p={[[x + w, y + 3, z + h * f], [x + w, y + d - 3, z + h * f], [x + w, y + d - 3, z + h * f + 0.8], [x + w, y + 3, z + h * f + 0.8]]} fill="#8a9eff" />
      ))}
    </g>
  );
  return (
    <Frame vb="-95 -125 190 180" shadow={[0, 40, 85, 20]} {...props}>
      {(g) => (
        <>
          {book(g, -52, -36, 0, 100, 70, 16)}
          {book(g, -44, -30, 16, 90, 62, 14)}
          {book(g, -48, -38, 30, 94, 66, 14)}
          {/* graduation cap */}
          <Box g={g} x={-16} y={-18} z={44} w={30} d={30} h={13} />
          <Box g={g} x={-34} y={-36} z={57} w={66} d={66} h={4} />
          <path d={`M${proj(-1, -3, 61).join(" ")} L${proj(30, -3, 61).join(" ")} L${proj(30, -3, 40).join(" ")}`} fill="none" stroke="#7ef0ff" strokeWidth="2" strokeLinecap="round" />
          <circle cx={proj(30, -3, 38)[0]} cy={proj(30, -3, 38)[1]} r="3" fill="#7ef0ff" />
        </>
      )}
    </Frame>
  );
}

export function BagIllo(props) {
  const handle = (y) => {
    const [ax, ay] = proj(-18, y, 76), [bx, by] = proj(18, y, 76), [cx, cy] = proj(0, y, 120);
    return `M${ax} ${ay} Q${cx} ${cy} ${bx} ${by}`;
  };
  return (
    <Frame vb="-85 -135 170 185" shadow={[0, 30, 70, 16]} {...props}>
      {(g) => (
        <>
          <path d={handle(-8)} fill="none" stroke="#2b40d4" strokeWidth="6" strokeLinecap="round" />
          <Box g={g} x={-38} y={-22} w={76} d={44} h={76} />
          <path d={handle(8)} fill="none" stroke="#b4c2ff" strokeWidth="6" strokeLinecap="round" />
          <Quad p={[[-24, 22, 22], [12, 22, 22], [12, 22, 50], [-24, 22, 50]]} fill="#fff" opacity="0.16" />
          <FaceCircle cx={-6} y={22} cz={36} r={8} fill="#c9d3ff" opacity="0.7" />
        </>
      )}
    </Frame>
  );
}

export function ChartIllo(props) {
  return (
    <Frame vb="-95 -125 190 180" shadow={[0, 40, 85, 20]} {...props}>
      {(g) => (
        <>
          <Box g={g} x={-58} y={-26} w={118} d={52} h={6} />
          {[[-48, 34], [-13, 60], [22, 92]].map(([x, h]) => (
            <g key={x}>
              <Box g={g} x={x} y={-13} z={6} w={26} d={26} h={h} />
              <Quad p={[[x + 4, 13, h - 6], [x + 10, 13, h], [x + 10, 13, h - 18], [x + 4, 13, h - 24]]} fill="#fff" opacity="0.16" />
            </g>
          ))}
        </>
      )}
    </Frame>
  );
}

export function LayersIllo(props) {
  return (
    <Frame vb="-105 -140 210 205" shadow={[0, 48, 95, 22]} {...props}>
      {(g) => (
        <>
          <Box g={g} x={-52} y={-52} w={104} d={104} h={10} />
          <Box g={g} x={-52} y={-52} z={28} w={104} d={104} h={10} />
          <Box g={g} x={-52} y={-52} z={56} w={104} d={104} h={10} />
          <polygon points={pts([-30, -30, 66.2], [30, -30, 66.2], [30, 30, 66.2], [-30, 30, 66.2])} fill="#fff" opacity="0.25" />
        </>
      )}
    </Frame>
  );
}

/** An extruded gear, drawn face-on then tilted — the same look as the reference artwork. */
export function GearIllo({ className = "" }) {
  const { g, defs } = useIso();
  const teeth = 9, R = 78, r = 62, hole = 26;
  const step = (Math.PI * 2) / teeth;
  const pt = (a, rad) => `${(Math.cos(a) * rad).toFixed(1)} ${(Math.sin(a) * rad).toFixed(1)}`;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    d += `${i ? "L" : "M"}${pt(a, r)} L${pt(a + step * 0.16, R)} L${pt(a + step * 0.44, R)} L${pt(a + step * 0.6, r)} `;
  }
  d += `Z M${hole} 0 A${hole} ${hole} 0 1 0 ${-hole} 0 A${hole} ${hole} 0 1 0 ${hole} 0 Z`;
  return (
    <svg viewBox="-120 -115 240 230" preserveAspectRatio="xMidYMax meet" className={`h-full w-full overflow-visible ${className}`} aria-hidden="true" focusable="false">
      {defs}
      <ellipse cx="10" cy="80" rx="95" ry="20" fill="#0f1c8a" opacity="0.35" filter={g.soft} />
      <g transform="rotate(-18) scale(1 0.78) rotate(12)">
        {Array.from({ length: 16 }, (_, i) => 16 - i).map((i) => (
          <path key={i} d={d} fillRule="evenodd" fill={i > 1 ? g.right : g.left} transform={`translate(${i * 0.7} ${i * 1.25})`} />
        ))}
        <path d={d} fillRule="evenodd" fill={g.top} />
        <circle r={hole + 12} fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" />
      </g>
    </svg>
  );
}
