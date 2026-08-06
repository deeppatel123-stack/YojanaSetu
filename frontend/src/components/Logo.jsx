export function Logo({ className = "h-9 w-9", showText = false, textClassName = "" }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg 
        viewBox="0 0 48 48" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className={className} 
        aria-hidden="true"
      >
        {/* Deep Teal Background Base */}
        <rect width="48" height="48" rx="14" fill="#0F6B73" />
        
        {/* Left Side: Student Graduation Cap Emblem (White) */}
        <path d="M12 18 L20 14 L28 18 L20 22 Z" fill="#FFFFFF" opacity="0.9" />
        <path d="M15 20.5 V24.5 C15 26 20 27.5 20 27.5 C20 27.5 25 26 25 24.5 V20.5" stroke="#FFFFFF" strokeWidth="1.5" fill="none" opacity="0.9" />

        {/* Right Side: Farmer Wheat Sprout Emblem (White) */}
        <path d="M32 28 C30 22, 34 16, 36 14 C36 16, 38 20, 36 24 C38 22, 42 20, 42 20 C40 24, 36 27, 32 28 Z" fill="#FFFFFF" opacity="0.9" />
        <line x1="32" y1="28" x2="32" y2="34" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.9" />

        {/* Connecting Setu Bridge Arch (Orange Accent) */}
        <path 
          d="M8 32 C 16 20, 32 20, 40 32" 
          stroke="#F5A623" 
          strokeWidth="3.5" 
          strokeLinecap="round" 
        />

        {/* Base Foundation Bar */}
        <rect x="7" y="35" width="34" height="3" rx="1.5" fill="#FFFFFF" />

        {/* Center Connection Star / AI Node */}
        <path d="M24 11 L25.2 13.8 L28 15 L25.2 16.2 L24 19 L22.8 16.2 L20 15 L22.8 13.8 Z" fill="#F5A623" />
      </svg>

      {showText && (
        <span className={`font-display font-extrabold tracking-tight text-foreground ${textClassName}`}>
          Yojana<span className="text-[#0F6B73]">Setu</span>
        </span>
      )}
    </div>
  );
}
