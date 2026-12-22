// Dotted globe with routes running from Sri Lanka to the group's markets.
// Every point is projected from real coordinates, so the geography holds up.
const SIZE = 600;
const RADIUS = 245;
const CENTER = { lon: 40, lat: 26 };
const RAD = Math.PI / 180;

// Deliberately coarse outlines ([lon, lat]); they only decide where dots go.
const LAND = [
  // Africa
  [[-17, 15], [-16, 22], [-10, 30], [-6, 36], [10, 37], [11, 33], [20, 31], [32, 31], [35, 27], [39, 16], [43, 11], [51, 12], [47, 4], [40, -4], [40, -15], [35, -22], [32, -29], [26, -34], [18, -34], [12, -17], [13, -5], [9, 3], [4, 6], [-8, 4], [-13, 9]],
  // Arabian Peninsula
  [[35, 28], [36, 33], [42, 37], [48, 30], [51, 25], [56, 25], [59, 22], [54, 17], [44, 13], [39, 21]],
  // Europe and Asia
  [[-9, 37], [-9, 43], [-1, 44], [-4, 48], [3, 51], [8, 54], [9, 57], [12, 55], [20, 55], [24, 59], [30, 60], [22, 60], [21, 64], [25, 65], [17, 62], [18, 59], [13, 56], [6, 58], [6, 62], [14, 68], [25, 71], [40, 67], [60, 69], [75, 73], [100, 77], [140, 73], [170, 69], [178, 66], [160, 60], [142, 59], [135, 54], [140, 48], [130, 42], [127, 35], [122, 40], [118, 38], [122, 31], [118, 24], [108, 21], [109, 12], [105, 9], [101, 13], [103, 2], [99, 8], [97, 17], [91, 22], [87, 21], [80, 15], [80, 11], [77, 8], [73, 17], [72, 21], [67, 25], [57, 26], [50, 30], [48, 30], [42, 37], [36, 36], [28, 37], [27, 41], [41, 41], [38, 46], [31, 46], [28, 42], [23, 40], [22, 37], [19, 42], [13, 45], [18, 40], [16, 38], [10, 44], [3, 43], [0, 39], [-5, 36]],
  // Great Britain
  [[-6, 50], [2, 51], [1, 54], [-2, 59], [-7, 58], [-4, 54]],
  // Madagascar
  [[44, -25], [47, -25], [50, -15], [44, -17]],
];

// Rounded so server and browser render identical markup.
const round = (n) => Math.round(n * 10) / 10;

function project(lon, lat) {
  const dLon = (lon - CENTER.lon) * RAD;
  const phi = lat * RAD;
  const phi0 = CENTER.lat * RAD;
  const depth =
    Math.sin(phi0) * Math.sin(phi) +
    Math.cos(phi0) * Math.cos(phi) * Math.cos(dLon);
  return {
    x: round(SIZE / 2 + RADIUS * Math.cos(phi) * Math.sin(dLon)),
    y: round(
      SIZE / 2 -
        RADIUS *
          (Math.cos(phi0) * Math.sin(phi) -
            Math.sin(phi0) * Math.cos(phi) * Math.cos(dLon)),
    ),
    visible: depth > 0.06,
  };
}

function isInside([x, y], polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function buildLandPath() {
  const step = 2.6;
  let d = "";
  for (let lat = -36; lat <= 78; lat += step) {
    const lonStep = step / Math.cos(lat * RAD);
    for (let lon = -20; lon <= 180; lon += lonStep) {
      const point = project(lon, lat);
      if (point.visible && LAND.some((shape) => isInside([lon, lat], shape))) {
        d += `M${point.x} ${point.y}h0`;
      }
    }
  }
  return d;
}

const LAND_PATH = buildLandPath();
const ORIGIN = project(80.8, 7.6);

const DESTINATIONS = [
  { label: "Gulf", at: project(50, 24.5), dx: -14, dy: 24, anchor: "end", lift: 60 },
  { label: "Europe", at: project(24, 46), dx: 0, dy: -16, anchor: "middle", lift: 120 },
  { label: "United Kingdom", at: project(-1, 52), dx: 12, dy: -18, anchor: "end", lift: 190 },
  { label: "Worldwide", at: project(112, 34), dx: 4, dy: -18, anchor: "middle", lift: -50 },
].map((item) => {
  const midX = (ORIGIN.x + item.at.x) / 2;
  const midY = (ORIGIN.y + item.at.y) / 2 - item.lift;
  return {
    ...item,
    path: `M${ORIGIN.x} ${ORIGIN.y}Q${round(midX)} ${round(midY)} ${item.at.x} ${item.at.y}`,
  };
});

export default function GroupRoutesGlobe({ className = "" }) {
  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="img"
      aria-label="Globe showing routes from Sri Lanka to the Gulf, Europe, the United Kingdom and worldwide"
      className={className}
    >
      <defs>
        <radialGradient id="globe-fill" cx="62%" cy="60%" r="70%">
          <stop offset="0%" stopColor="#6b4a2c" />
          <stop offset="60%" stopColor="#402f22" />
          <stop offset="100%" stopColor="#2a1f17" />
        </radialGradient>
      </defs>

      <circle cx="300" cy="300" r={RADIUS} fill="url(#globe-fill)" />
      <circle cx="300" cy="300" r={RADIUS} fill="none" stroke="#fcd34d" strokeOpacity="0.3" />
      <circle
        className="globe-orbit"
        cx="300"
        cy="300"
        r="278"
        fill="none"
        stroke="#fcd34d"
        strokeOpacity="0.28"
        strokeDasharray="2 12"
        strokeLinecap="round"
        strokeWidth="2"
      />
      <path d={LAND_PATH} stroke="#e9cfa4" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" />

      {DESTINATIONS.map((item) => (
        <g key={item.label}>
          <path
            className="globe-route"
            d={item.path}
            pathLength="1"
            fill="none"
            stroke="#fcd34d"
            strokeOpacity="0.65"
            strokeWidth="2"
            strokeDasharray="1 1"
          />
          <path
            className="globe-pulse"
            d={item.path}
            pathLength="1"
            fill="none"
            stroke="#fff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="0.05 2"
            strokeDashoffset="0.1"
            opacity="0"
          />
          <g className="globe-stop">
            <circle cx={item.at.x} cy={item.at.y} r="6" fill="#31261d" stroke="#fcd34d" strokeWidth="3" />
            <text
              x={item.at.x + item.dx}
              y={item.at.y + item.dy}
              textAnchor={item.anchor}
              fill="#fff"
              stroke="#31261d"
              strokeWidth="5"
              paintOrder="stroke"
              fontSize="18"
              fontWeight="700"
            >
              {item.label}
            </text>
          </g>
        </g>
      ))}

      <circle className="globe-ring" cx={ORIGIN.x} cy={ORIGIN.y} r="12" fill="none" stroke="#fcd34d" strokeWidth="2" />
      {/* The island itself, enlarged so it reads as the point of origin */}
      <path
        transform={`translate(${ORIGIN.x} ${ORIGIN.y})`}
        d="M-3-15C3-13 10-3 10 5 10 13 4 17-1 16-8 15-9 7-8 0-7-6-7-12-3-15Z"
        fill="#fbbf24"
        stroke="#31261d"
        strokeWidth="2"
      />
      <text
        x={ORIGIN.x}
        y={ORIGIN.y + 42}
        textAnchor="middle"
        fill="#fcd34d"
        stroke="#31261d"
        strokeWidth="5"
        paintOrder="stroke"
        fontSize="21"
        fontWeight="700"
      >
        Sri Lanka
      </text>
    </svg>
  );
}
