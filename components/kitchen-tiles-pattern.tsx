"use client"

export function KitchenTilesPattern() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="kitchen-tiles" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            {/* Main tile */}
            <rect
              x="2"
              y="2"
              width="46"
              height="46"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-primary"
            />
            <rect
              x="52"
              y="2"
              width="46"
              height="46"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-primary"
            />
            <rect
              x="2"
              y="52"
              width="46"
              height="46"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-primary"
            />
            <rect
              x="52"
              y="52"
              width="46"
              height="46"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-primary"
            />

            {/* Decorative elements - utensils */}
            <g className="text-secondary" opacity="0.5">
              {/* Fork */}
              <line x1="15" y1="15" x2="15" y2="35" stroke="currentColor" strokeWidth="0.5" />
              <line x1="12" y1="15" x2="12" y2="22" stroke="currentColor" strokeWidth="0.5" />
              <line x1="18" y1="15" x2="18" y2="22" stroke="currentColor" strokeWidth="0.5" />

              {/* Spoon */}
              <circle cx="65" cy="20" r="4" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <line x1="65" y1="24" x2="65" y2="35" stroke="currentColor" strokeWidth="0.5" />

              {/* Knife */}
              <line x1="25" y1="65" x2="25" y2="85" stroke="currentColor" strokeWidth="0.5" />
              <path d="M 20 65 L 25 75 L 30 65 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />

              {/* Plate */}
              <circle cx="75" cy="75" r="8" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="75" cy="75" r="5" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#kitchen-tiles)" />
      </svg>
    </div>
  )
}
