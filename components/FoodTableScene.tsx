import React from 'react';

interface FoodTableSceneProps {
  className?: string;
}

interface SausageSlice {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rotate: number;
  opacity?: number;
}

interface TofuCube {
  x: number;
  y: number;
  size: number;
  rotate?: number;
}

interface PepperSpec {
  x: number;
  y: number;
  rotate: number;
  scale?: number;
  opacity?: number;
}

interface ScallionSpec {
  x: number;
  y: number;
  angle: number;
  length: number;
  width?: number;
}

interface SteamSpec {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  delay: number;
}

const OUTSIDE_SAUSAGES: SausageSlice[] = [
  { cx: 238, cy: 210, rx: 110, ry: 34, rotate: -18 },
  { cx: 356, cy: 190, rx: 128, ry: 36, rotate: 9, opacity: 0.92 },
  { cx: 762, cy: 248, rx: 118, ry: 34, rotate: -10 },
  { cx: 646, cy: 214, rx: 110, ry: 32, rotate: 16, opacity: 0.9 },
];

const OUTSIDE_TOFU: TofuCube[] = [
  { x: 184, y: 478, size: 72, rotate: -6 },
  { x: 252, y: 520, size: 68, rotate: 8 },
  { x: 728, y: 536, size: 66, rotate: -4 },
];

const OUTSIDE_PEPPERS: PepperSpec[] = [
  { x: 190, y: 352, rotate: -48, scale: 1 },
  { x: 308, y: 320, rotate: 22, scale: 0.9, opacity: 0.85 },
  { x: 840, y: 280, rotate: 36, scale: 1 },
  { x: 708, y: 610, rotate: -16, scale: 1.05 },
];

const OUTSIDE_SCALLIONS: ScallionSpec[] = [
  { x: 290, y: 280, angle: -45, length: 190 },
  { x: 256, y: 300, angle: -28, length: 170 },
  { x: 220, y: 320, angle: -12, length: 160 },
];

const POT_SAUSAGES: SausageSlice[] = [
  { cx: 658, cy: 320, rx: 88, ry: 34, rotate: -32 },
  { cx: 696, cy: 360, rx: 76, ry: 30, rotate: -18, opacity: 0.95 },
  { cx: 638, cy: 360, rx: 70, ry: 28, rotate: -6, opacity: 0.9 },
];

const POT_TOFU: TofuCube[] = [
  { x: 476, y: 482, size: 108, rotate: -8 },
  { x: 394, y: 450, size: 108, rotate: -12 },
];

const POT_BEANS: { cx: number; cy: number; r: number }[] = [
  { cx: 560, cy: 442, r: 14 },
  { cx: 594, cy: 456, r: 12 },
  { cx: 586, cy: 420, r: 12 },
  { cx: 620, cy: 436, r: 13 },
  { cx: 612, cy: 470, r: 11 },
  { cx: 642, cy: 454, r: 13 },
];

const POT_PEPPERS: PepperSpec[] = [
  { x: 620, y: 480, rotate: 30, scale: 0.7 },
  { x: 664, y: 446, rotate: 60, scale: 0.6, opacity: 0.8 },
  { x: 600, y: 498, rotate: 12, scale: 0.65 },
];

const STEAM_CLOUDS: SteamSpec[] = [
  { cx: 430, cy: 190, rx: 70, ry: 120, delay: 0 },
  { cx: 536, cy: 160, rx: 80, ry: 130, delay: 1.2 },
  { cx: 648, cy: 210, rx: 70, ry: 110, delay: 2.4 },
];

const CHILI_PATH = `
  M -42 -6
  C -58 -20 -46 -40 -24 -44
  C -4 -48 20 -36 34 -12
  C 44 6 30 32 8 38
  C -12 42 -28 32 -36 16
  C -40 6 -34 4 -42 -6
  Z
`;

const CHILI_STEM_PATH = `
  M -40 -10
  L -56 -24
  L -46 -32
  L -32 -16
  Z
`;

export const FoodTableScene: React.FC<FoodTableSceneProps> = ({ className = '' }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 1024 768"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="tableBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7a020c" />
            <stop offset="60%" stopColor="#530006" />
            <stop offset="100%" stopColor="#280002" />
          </linearGradient>
          <pattern id="tableWaves" width="120" height="60" patternUnits="userSpaceOnUse">
            <rect width="120" height="60" fill="transparent" />
            <path
              d="M0 50 Q 30 10 60 50 T 120 50"
              stroke="#a1161f"
              strokeWidth="8"
              fill="none"
              opacity="0.22"
            />
          </pattern>
          <linearGradient id="woodBase" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7c4a2d" />
            <stop offset="50%" stopColor="#5a311b" />
            <stop offset="100%" stopColor="#6a3b20" />
          </linearGradient>
          <pattern id="woodGrain" width="16" height="140" patternUnits="userSpaceOnUse">
            <rect width="16" height="140" fill="transparent" />
            <path d="M8 0 V140" stroke="#a06038" strokeWidth="2" opacity="0.2" />
            <path d="M4 30 Q 8 40 4 50" stroke="#a06038" strokeWidth="1.4" opacity="0.24" fill="none" />
          </pattern>
          <pattern id="borderPattern" width="48" height="48" patternUnits="userSpaceOnUse">
            <rect width="48" height="48" fill="#7a141b" />
            <path d="M0 16 H32 V48" stroke="#f6c461" strokeWidth="6" fill="none" />
            <path d="M16 0 H48 V32" stroke="#f6c461" strokeWidth="6" fill="none" />
          </pattern>
          <mask id="placemat-border">
            <rect x="92" y="70" width="840" height="628" rx="56" fill="white" />
            <rect x="120" y="100" width="784" height="572" rx="48" fill="black" />
          </mask>
          <linearGradient id="matInner" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c5854c" />
            <stop offset="1" stopColor="#a16134" />
          </linearGradient>
          <linearGradient id="potBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3b1418" />
            <stop offset="1" stopColor="#1c0508" />
          </linearGradient>
          <linearGradient id="potRim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#5c1f25" />
            <stop offset="0.5" stopColor="#a4433e" />
            <stop offset="1" stopColor="#5c1f25" />
          </linearGradient>
          <linearGradient id="handleGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1e0506" />
            <stop offset="1" stopColor="#3a1417" />
          </linearGradient>
          <radialGradient id="soupGradient" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffb347" />
            <stop offset="30%" stopColor="#ff7e32" />
            <stop offset="60%" stopColor="#c22f1b" />
            <stop offset="100%" stopColor="#71100e" />
          </radialGradient>
          <linearGradient id="noodleFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f9d57a" />
            <stop offset="1" stopColor="#f2aa40" />
          </linearGradient>
          <linearGradient id="tofuFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffe2b8" />
            <stop offset="1" stopColor="#f0b974" />
          </linearGradient>
          <linearGradient id="sausageFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff9f84" />
            <stop offset="1" stopColor="#f06452" />
          </linearGradient>
          <linearGradient id="pepperFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff6040" />
            <stop offset="1" stopColor="#c30d0d" />
          </linearGradient>
          <linearGradient id="scallionFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#79db96" />
            <stop offset="1" stopColor="#1e8140" />
          </linearGradient>
          <radialGradient id="steamFill" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="rgba(255,255,255,0.8)" />
            <stop offset="1" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>

        <rect width="1024" height="768" fill="url(#tableBg)" />
        <rect width="1024" height="768" fill="url(#tableWaves)" />

        <rect
          x="80"
          y="52"
          width="864"
          height="644"
          rx="64"
          fill="url(#woodBase)"
        />
        <rect
          x="80"
          y="52"
          width="864"
          height="644"
          rx="64"
          fill="url(#woodGrain)"
        />
        <rect
          x="80"
          y="52"
          width="864"
          height="644"
          rx="64"
          stroke="#fbd68a"
          strokeWidth="4"
          fill="transparent"
          opacity="0.8"
        />
        <rect
          x="92"
          y="70"
          width="840"
          height="628"
          rx="56"
          fill="url(#borderPattern)"
          mask="url(#placemat-border)"
          opacity="0.85"
        />
        <rect
          x="120"
          y="98"
          width="784"
          height="572"
          rx="48"
          fill="url(#matInner)"
        />

        {OUTSIDE_SAUSAGES.map((slice, index) => (
          <ellipse
            key={`outside-sausage-${index}`}
            cx={slice.cx}
            cy={slice.cy}
            rx={slice.rx}
            ry={slice.ry}
            fill="url(#sausageFill)"
            transform={`rotate(${slice.rotate} ${slice.cx} ${slice.cy})`}
            opacity={slice.opacity ?? 1}
          />
        ))}

        {OUTSIDE_TOFU.map((cube, index) => (
          <g
            key={`outside-tofu-${index}`}
            transform={`translate(${cube.x} ${cube.y}) rotate(${cube.rotate ?? 0})`}
          >
            <rect
              x={-cube.size / 2}
              y={-cube.size / 2}
              width={cube.size}
              height={cube.size}
              rx={cube.size * 0.18}
              fill="url(#tofuFill)"
              stroke="#c8894c"
              strokeWidth="4"
            />
            <rect
              x={-cube.size / 2 + 6}
              y={-cube.size / 2 + 6}
              width={cube.size - 12}
              height={cube.size - 12}
              rx={cube.size * 0.14}
              fill="white"
              opacity="0.15"
            />
          </g>
        ))}

        {OUTSIDE_SCALLIONS.map((stalk, index) => (
          <g
            key={`scallion-${index}`}
            transform={`translate(${stalk.x} ${stalk.y}) rotate(${stalk.angle})`}
          >
            <rect
              x={-((stalk.width ?? 16) / 2)}
              y={-(stalk.length / 2)}
              width={stalk.width ?? 16}
              height={stalk.length}
              rx={(stalk.width ?? 16) / 2}
              fill="url(#scallionFill)"
              opacity="0.88"
            />
            <rect
              x={-4}
              y={-(stalk.length / 2)}
              width={8}
              height={stalk.length}
              rx={4}
              fill="white"
              opacity="0.2"
            />
          </g>
        ))}

        {OUTSIDE_PEPPERS.map((pepper, index) => (
          <g
            key={`outside-pepper-${index}`}
            transform={`translate(${pepper.x} ${pepper.y}) rotate(${pepper.rotate}) scale(${pepper.scale ?? 1})`}
            opacity={pepper.opacity ?? 1}
          >
            <path d={CHILI_PATH} fill="url(#pepperFill)" />
            <path d={CHILI_STEM_PATH} fill="#2c6b34" />
          </g>
        ))}

        {/* Pot shadow */}
        <ellipse cx="540" cy="534" rx="300" ry="116" fill="#1a0406" opacity="0.6" />

        {/* Pot handles */}
        <g fill="url(#handleGrad)">
          <path d="M220 392 C 150 420 150 500 220 536 L 248 520 C 198 490 198 430 252 408 Z" />
          <path d="M860 392 C 930 420 930 500 860 536 L 832 520 C 882 490 882 430 828 408 Z" />
        </g>

        {/* Pot body */}
        <ellipse cx="540" cy="440" rx="310" ry="190" fill="url(#potBody)" />
        <ellipse
          cx="540"
          cy="388"
          rx="300"
          ry="156"
          fill="url(#potRim)"
          stroke="#2a070c"
          strokeWidth="10"
        />
        <ellipse
          cx="540"
          cy="388"
          rx="252"
          ry="130"
          fill="url(#soupGradient)"
          stroke="#4a080c"
          strokeWidth="12"
        />
        <ellipse
          cx="540"
          cy="372"
          rx="230"
          ry="110"
          fill="rgba(255,255,255,0.08)"
          opacity="0.4"
        />

        {/* Noodle mass */}
        <g fill="url(#noodleFill)">
          <path d="M360 360 C 350 300 420 260 500 270 C 560 278 598 320 590 360 C 580 404 526 430 462 418 C 410 408 368 390 360 360 Z" opacity="0.92" />
          <path d="M400 360 C 390 330 430 310 480 314 C 530 318 560 348 548 376 C 532 412 474 410 430 392 C 412 384 404 374 400 360 Z" opacity="0.65" />
        </g>
        <path
          d="M380 338 C 414 310 466 318 506 340"
          stroke="#fce2a0"
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.4"
        />
        <path
          d="M392 368 C 432 344 484 356 524 382"
          stroke="#f7c35f"
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.4"
        />

        {/* Pot tofu */}
        {POT_TOFU.map((cube, index) => (
          <g
            key={`pot-tofu-${index}`}
            transform={`translate(${cube.x} ${cube.y}) rotate(${cube.rotate ?? 0})`}
          >
            <rect
              x={-cube.size / 2}
              y={-cube.size / 2}
              width={cube.size}
              height={cube.size * 0.65}
              rx={cube.size * 0.12}
              fill="url(#tofuFill)"
              stroke="#c8894c"
              strokeWidth="5"
            />
            <rect
              x={-cube.size / 2 + 10}
              y={-cube.size / 2 + 10}
              width={cube.size - 20}
              height={cube.size * 0.65 - 20}
              rx={cube.size * 0.08}
              fill="white"
              opacity="0.15"
            />
          </g>
        ))}

        {/* Pot sausages */}
        {POT_SAUSAGES.map((slice, index) => (
          <ellipse
            key={`pot-sausage-${index}`}
            cx={slice.cx}
            cy={slice.cy}
            rx={slice.rx}
            ry={slice.ry}
            fill="url(#sausageFill)"
            transform={`rotate(${slice.rotate} ${slice.cx} ${slice.cy})`}
            opacity={slice.opacity ?? 1}
          />
        ))}

        {/* Pot peppers */}
        {POT_PEPPERS.map((pepper, index) => (
          <g
            key={`pot-pepper-${index}`}
            transform={`translate(${pepper.x} ${pepper.y}) rotate(${pepper.rotate}) scale(${pepper.scale ?? 1})`}
            opacity={pepper.opacity ?? 1}
          >
            <path d={CHILI_PATH} fill="url(#pepperFill)" />
            <path d={CHILI_STEM_PATH} fill="#2c6b34" />
          </g>
        ))}

        {/* Beans */}
        {POT_BEANS.map((bean, index) => (
          <circle
            key={`bean-${index}`}
            cx={bean.cx}
            cy={bean.cy}
            r={bean.r}
            fill="#f87d46"
            stroke="#a02c18"
            strokeWidth="4"
          />
        ))}

        {/* Steam */}
        {STEAM_CLOUDS.map((cloud, index) => (
          <ellipse
            key={`steam-${index}`}
            className="food-table-steam"
            cx={cloud.cx}
            cy={cloud.cy}
            rx={cloud.rx}
            ry={cloud.ry}
            fill="url(#steamFill)"
            style={{ animationDelay: `${cloud.delay}s` }}
          />
        ))}
      </svg>

      <style>{`
        .food-table-steam {
          animation: food-steam-rise 7s ease-in-out infinite;
          transform-origin: center;
        }
        @keyframes food-steam-rise {
          0% { transform: translate3d(0, 0, 0) scale(0.8); opacity: 0; }
          20% { opacity: 0.35; }
          40% { transform: translate3d(10px, -20px, 0) scale(1); opacity: 0.45; }
          80% { transform: translate3d(-15px, -80px, 0) scale(1.2); opacity: 0.15; }
          100% { transform: translate3d(-20px, -120px, 0) scale(1.3); opacity: 0; }
        }
      `}</style>
    </div>
  );
};
