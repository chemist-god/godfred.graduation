/** Stylised graduate in gown, cap and kente stole, one arm reaching out (the envelope is placed in that hand). */
export default function Graduate({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 320 440" aria-hidden>
      <defs>
        <linearGradient id="gown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1B2A6B" />
          <stop offset="1" stopColor="#0B1230" />
        </linearGradient>
        <linearGradient id="sleeve" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#16225a" />
          <stop offset="1" stopColor="#0d1540" />
        </linearGradient>
        <pattern id="kente" width="18" height="22" patternUnits="userSpaceOnUse">
          <rect width="18" height="22" fill="#E9C46A" />
          <rect y="4" width="18" height="4" fill="#1F7A4D" />
          <rect y="12" width="18" height="3" fill="#B23A2E" />
          <rect x="7" y="15" width="4" height="7" fill="#0B1230" />
        </pattern>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#E9C46A" stopOpacity=".35" />
          <stop offset="1" stopColor="#E9C46A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="160" cy="200" r="170" fill="url(#halo)" />
      {/* gown */}
      <path d="M100 190 C120 170 200 170 220 190 L262 440 L58 440 Z" fill="url(#gown)" />
      <path d="M160 200 L160 440" stroke="#0a1035" strokeWidth="2" opacity=".6" />
      {/* hanging sleeve */}
      <path d="M100 190 C80 232 72 300 76 362 L106 364 C107 300 113 240 124 206 Z" fill="url(#sleeve)" />
      {/* reaching arm */}
      <path d="M208 190 C238 204 262 230 276 256 L258 270 C240 248 222 234 198 224 Z" fill="url(#sleeve)" />
      <circle cx="270" cy="264" r="11" fill="#4A2F23" />
      {/* neck + collar */}
      <rect x="149" y="148" width="22" height="34" rx="8" fill="#4A2F23" />
      <path d="M144 176 L160 198 L176 176 Z" fill="#FBF6EA" />
      {/* kente stole */}
      <path d="M142 180 L126 334 L146 334 L156 186 Z" fill="url(#kente)" />
      <path d="M178 180 L194 334 L174 334 L164 186 Z" fill="url(#kente)" />
      <path d="M126 334 L146 334 L144 346 L128 346 Z" fill="#E9C46A" />
      <path d="M174 334 L194 334 L192 346 L176 346 Z" fill="#E9C46A" />
      {/* head */}
      <ellipse cx="160" cy="128" rx="30" ry="34" fill="#4A2F23" />
      <path d="M150 140 Q160 147 170 140" stroke="#2b1a13" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* mortarboard */}
      <path d="M132 104 L188 104 L186 88 L134 88 Z" fill="#0B1230" />
      <path d="M160 62 L234 86 L160 110 L86 86 Z" fill="#0E1638" stroke="#E9C46A" strokeWidth="1.5" />
      <circle cx="160" cy="86" r="3.5" fill="#E9C46A" />
      <g className="tassel">
        <path d="M160 86 Q196 86 216 92 L216 122" stroke="#E9C46A" strokeWidth="2.5" fill="none" />
        <rect x="212" y="120" width="8" height="20" rx="2" fill="#E9C46A" />
      </g>
    </svg>
  );
}
