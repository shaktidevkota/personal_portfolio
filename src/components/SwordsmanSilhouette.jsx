// An original, minimalist standing-figure silhouette for ambient atmosphere.
// Deliberately abstract and geometric — not a likeness of any character,
// just a quiet nod to a disciplined, blade-ready stance. Rendered at very
// low opacity so it reads as texture, not imagery.
export default function SwordsmanSilhouette({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 600"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor">
        {/* head */}
        <circle cx="200" cy="90" r="34" />
        {/* torso */}
        <path d="M200 128 C 150 140, 140 200, 148 260 L 140 380 L 170 380 L 178 260 L 200 240 L 222 260 L 230 380 L 260 380 L 252 260 C 260 200, 250 140, 200 128 Z" />
        {/* legs, slightly wide stance */}
        <path d="M170 380 L 158 560 L 186 560 L 200 400 L 214 560 L 242 560 L 230 380 Z" />
        {/* left arm resting */}
        <path d="M148 260 C 120 270, 108 310, 112 360 L 128 358 C 126 320, 134 288, 154 272 Z" />
        {/* right arm holding a single blade, angled low — a resting stance, not a strike */}
        <path d="M252 260 C 278 272, 292 300, 296 340 L 340 470 L 330 476 L 284 348 C 278 316, 268 288, 246 272 Z" />
        {/* sheathed blade at hip, minimal geometric hint — not a realistic katana render */}
        <rect x="150" y="330" width="6" height="130" rx="3" transform="rotate(-8 153 395)" opacity="0.85" />
      </g>
    </svg>
  )
}
