export default function ChristmasTree({ themeConfig }) {
  const showTree =
    themeConfig.enabled &&
    (themeConfig.activeTheme === 'christmas' ||
      themeConfig.activeTheme === 'christmas_newyear');

  if (!showTree) return null;

  return (
    <div className="christmas-tree-corner" aria-hidden="true">
      <svg
        viewBox="0 0 120 155"
        className="christmas-tree-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="treeTier1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E8449" />
            <stop offset="100%" stopColor="#0E4B28" />
          </linearGradient>
          <linearGradient id="treeTier2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#196F3D" />
            <stop offset="100%" stopColor="#0B3B20" />
          </linearGradient>
          <linearGradient id="treeStar" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF1A8" />
            <stop offset="100%" stopColor="#F5B841" />
          </linearGradient>
        </defs>

        {/* Ground snow shadow */}
        <ellipse cx="60" cy="146" rx="42" ry="6" fill="rgba(255, 255, 255, 0.35)" />

        {/* Tree trunk */}
        <rect x="51" y="122" width="18" height="22" rx="3" fill="#6E3B1E" />

        {/* Gift boxes */}
        <g>
          <rect x="24" y="130" width="18" height="14" rx="2" fill="#C81E32" />
          <rect x="31" y="130" width="4" height="14" fill="#F5C451" />
          <rect x="24" y="135" width="18" height="3" fill="#F5C451" />

          <rect x="78" y="132" width="16" height="12" rx="2" fill="#D99B16" />
          <rect x="84" y="132" width="4" height="12" fill="#FFFFFF" />
        </g>

        {/* Bottom pine tier */}
        <polygon points="60,54 14,125 106,125" fill="url(#treeTier2)" />
        {/* Middle pine tier */}
        <polygon points="60,36 22,96 98,96" fill="url(#treeTier1)" />
        {/* Top pine tier */}
        <polygon points="60,18 32,66 88,66" fill="url(#treeTier1)" />

        {/* Garland */}
        <path
          d="M36 62 Q60 72 84 60"
          fill="none"
          stroke="#F5C451"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M27 92 Q60 105 93 90"
          fill="none"
          stroke="#F5C451"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M19 120 Q60 132 101 118"
          fill="none"
          stroke="#F5C451"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* Twinkling ornaments / lights */}
        <circle cx="52" cy="52" r="3.5" fill="#FF4D5E" className="tree-light tree-light--1" />
        <circle cx="69" cy="56" r="3.2" fill="#FFE066" className="tree-light tree-light--2" />
        <circle cx="44" cy="78" r="3.8" fill="#FFE066" className="tree-light tree-light--3" />
        <circle cx="62" cy="83" r="3.8" fill="#FF4D5E" className="tree-light tree-light--1" />
        <circle cx="78" cy="79" r="3.4" fill="#FFFFFF" className="tree-light tree-light--2" />
        <circle cx="35" cy="108" r="4" fill="#FF4D5E" className="tree-light tree-light--2" />
        <circle cx="54" cy="112" r="3.8" fill="#FFFFFF" className="tree-light tree-light--3" />
        <circle cx="71" cy="107" r="4" fill="#FFE066" className="tree-light tree-light--1" />
        <circle cx="88" cy="112" r="3.6" fill="#FF4D5E" className="tree-light tree-light--3" />

        {/* Top glowing star */}
        <polygon
          points="60,4 63.6,12.2 72.5,13 65.8,18.8 67.8,27.5 60,22.8 52.2,27.5 54.2,18.8 47.5,13 56.4,12.2"
          fill="url(#treeStar)"
          className="tree-star"
        />
      </svg>
    </div>
  );
}
