// Illustrated group office: rock fortress and sea behind, palms and a
// tuk-tuk in front. Classes prefixed "scene-" are animated by the page.
const INK = "#31261d";

function Palm({ x, y, scale = 1, flip = false }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
    >
      <g className="scene-palm">
        <path
          d="M-7 0C-4-60 2-110 22-158L31-155C14-106 9-56 9 0Z"
          fill="#a9713f"
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M-4-34 9-31M-1-66 11-62M6-98 17-94M14-126 24-122"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <g fill="#3f7d54" stroke={INK} strokeWidth="3" strokeLinejoin="round">
          <path d="M27-158C0-190-36-186-54-156-30-168-4-166 27-158Z" />
          <path d="M27-158C10-206-18-222-48-212-18-206 4-190 27-158Z" />
          <path d="M27-158C30-204 56-224 86-216 60-206 42-190 27-158Z" />
          <path d="M27-158C56-186 92-180 106-148 82-162 56-164 27-158Z" />
          <path d="M27-158C4-150-20-132-24-102-8-124 8-140 27-158Z" />
          <path d="M27-158C52-148 72-130 74-100 60-122 46-140 27-158Z" />
        </g>
        <circle
          cx="21"
          cy="-148"
          r="7"
          fill="#d98a3d"
          stroke={INK}
          strokeWidth="2.5"
        />
        <circle
          cx="34"
          cy="-147"
          r="7"
          fill="#d98a3d"
          stroke={INK}
          strokeWidth="2.5"
        />
      </g>
    </g>
  );
}

function OfficeWindow({ x, y, width = 34, height = 44 }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="3"
        fill="#8fc7c4"
        stroke={INK}
        strokeWidth="3"
      />
      <rect
        className="scene-light"
        x={x + 1.5}
        y={y + 1.5}
        width={width - 3}
        height={height - 3}
        rx="2"
        fill="#fcd34d"
      />
      <path
        d={`M${x + width / 2} ${y}v${height}M${x} ${y + height / 2}h${width}`}
        stroke={INK}
        strokeWidth="2.5"
      />
    </g>
  );
}

// landmark "rock" draws a rock fortress behind the office; "boat" puts a
// river boat on the water instead.
export default function GroupOfficeScene({
  className = "",
  signText = "ABU MUAADH",
  vehicleColor = "#d10138",
  landmark = "rock",
  label = "Illustration of the Abu Muaadh office, with palm trees, a rock fortress, the sea and a tuk-tuk",
}) {
  const longSign = signText.length > 14;

  return (
    <svg
      viewBox="0 0 640 540"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label={label}
      className={className}
    >
      <rect width="640" height="540" fill="#fdebc3" />
      <g className="scene-sun">
        <circle cx="500" cy="170" r="92" fill="#fbd778" opacity="0.6" />
        <circle cx="500" cy="170" r="64" fill="#fbbf24" />
      </g>

      <g fill="#fffaf0">
        <path
          className="scene-cloud"
          d="M70 112a20 20 0 0 1 8-38 32 32 0 0 1 60-4 24 24 0 0 1 20 42Z"
        />
        <path
          className="scene-cloud"
          d="M392 92a14 14 0 0 1 6-27 23 23 0 0 1 43-3 17 17 0 0 1 13 30Z"
        />
      </g>

      <path
        d="M-10 190Q250-40 650 70"
        fill="none"
        stroke={INK}
        strokeOpacity="0.35"
        strokeWidth="2.5"
        strokeDasharray="5 10"
        strokeLinecap="round"
      />
      <g transform="translate(300 53) rotate(-3)">
        <path
          className="scene-plane"
          d="M30 0C30-5 22-7 14-7H6L-8-25H-16L-8-7H-22L-29-15H-35L-31 0-35 15H-29L-22 7H-8L-16 25H-8L6 7H14C22 7 30 5 30 0Z"
          fill="#fffaf0"
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>

      {/* Rock fortress, hills and sea */}
      {landmark === "rock" && (
        <>
          <path
            d="M22 372 40 262C44 236 58 226 82 224L160 216C186 214 198 226 202 248L222 372Z"
            fill="#c98452"
          />
          <path
            d="M40 262C44 236 58 226 82 224L160 216C186 214 198 226 202 248L190 240 168 246 140 236 104 248 74 242Z"
            fill="#6f9a5e"
          />
          <path
            d="M84 262 78 340M124 258 128 350M164 258 174 340"
            stroke="#a5643a"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </>
      )}
      <path d="M-10 384Q70 316 170 352T330 344V420H-10Z" fill="#7fa86a" />
      <path d="M380 342H650V430H380Z" fill="#5fa9a8" />
      <path
        className="scene-wave"
        d="M470 362h44M548 374h54M496 390h36M586 354h30"
        stroke="#d8efe9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {landmark === "boat" && (
        <g transform="translate(592 384)">
          <g
            className="scene-boat"
            stroke={INK}
            strokeWidth="3"
            strokeLinejoin="round"
          >
            <path d="M-20-8Q0-32 20-8Z" fill="#c2552f" />
            <path d="M-40-8Q0 20 40-8L34-14H-34Z" fill="#8a5a34" />
          </g>
        </g>
      )}
      <path d="M-10 404Q160 382 330 398T650 396V550H-10Z" fill="#e6bf83" />

      {/* Office */}
      <g strokeLinejoin="round">
        <rect
          x="196"
          y="222"
          width="256"
          height="208"
          fill="#fffaf0"
          stroke={INK}
          strokeWidth="3.5"
        />
        <path
          d="M172 226 214 160H434L476 226Z"
          fill="#c2552f"
          stroke={INK}
          strokeWidth="3.5"
        />
        <path d="M200 204H448M214 182H434" stroke="#93391c" strokeWidth="3" />
        <OfficeWindow x={216} y={242} />
        <OfficeWindow x={274} y={242} />
        <OfficeWindow x={340} y={242} />
        <OfficeWindow x={398} y={242} />
        <rect x="186" y="300" width="276" height="34" rx="4" fill={INK} />
        <text
          x="324"
          y={longSign ? 322 : 323}
          textAnchor="middle"
          fill="#fcd34d"
          fontSize={longSign ? 14 : 19}
          fontWeight="700"
          letterSpacing={longSign ? 1.5 : 3}
        >
          {signText}
        </text>
        <OfficeWindow x={218} y={352} width={46} />
        <OfficeWindow x={384} y={352} width={46} />
        <rect
          x="290"
          y="348"
          width="68"
          height="82"
          fill="#8a5a34"
          stroke={INK}
          strokeWidth="3.5"
        />
        <path d="M324 348v82" stroke={INK} strokeWidth="3" />
        <path
          d="M316 388v12M332 388v12"
          stroke="#fcd34d"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M202 334h12v96h-12ZM272 334h12v96h-12ZM364 334h12v96h-12ZM434 334h12v96h-12Z"
          fill="#fff"
          stroke={INK}
          strokeWidth="3"
        />
        <path
          d="M184 430H464V444H184Z"
          fill="#d8c8ae"
          stroke={INK}
          strokeWidth="3.5"
        />
      </g>

      <Palm x={128} y={452} scale={1.05} flip />
      <Palm x={524} y={446} scale={1.2} />

      <g fill="#3f7d54" stroke={INK} strokeWidth="3">
        <path d="M150 452c-4-22 10-34 22-24 8-14 28-8 28 8 12 0 14 12 8 16Z" />
        <path d="M444 452c-6-16 6-26 16-18 8-12 26-6 26 8 8 0 10 8 6 10Z" />
      </g>

      {/* Road and tuk-tuk */}
      <path d="M-10 474H650V550H-10Z" fill="#57483c" />
      <path
        d="M10 514H650"
        stroke="#fcd34d"
        strokeWidth="5"
        strokeDasharray="34 26"
      />
      <g className="scene-tuktuk">
        <g
          transform="translate(64 408)"
          stroke={INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        >
          <path
            d="M8 74V22C8 10 16 4 28 4H88C102 4 110 12 116 26L130 58C138 60 142 66 142 78H8Z"
            fill={vehicleColor}
          />
          <path d="M4 24C6 8 16 0 30 0H88C102 0 110 8 116 22Z" fill={INK} />
          <path d="M22 28H58V52H22ZM70 28H102L114 56H70Z" fill="#fdebc3" />
          <path d="M8 64H140" stroke="#fcd34d" strokeWidth="5" />
          <circle cx="134" cy="69" r="5" fill="#fcd34d" strokeWidth="2.5" />
          <circle cx="36" cy="82" r="15" fill={INK} />
          <circle cx="36" cy="82" r="5" fill="#fdebc3" />
          <circle cx="118" cy="82" r="15" fill={INK} />
          <circle cx="118" cy="82" r="5" fill="#fdebc3" />
        </g>
      </g>
    </svg>
  );
}
