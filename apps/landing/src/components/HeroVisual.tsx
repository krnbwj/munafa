/** Full-bleed atmospheric visual plane behind hero copy. */
export function HeroVisual() {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: "-8%",
          top: "8%",
          width: "min(72vw, 720px)",
          height: "min(72vw, 720px)",
          borderRadius: "42% 58% 55% 45% / 48% 42% 58% 52%",
          background:
            "linear-gradient(135deg, rgba(47,111,94,0.85) 0%, rgba(26,77,62,0.9) 40%, rgba(224,122,95,0.55) 100%)",
          animation: "munafa-drift 14s ease-in-out infinite",
          filter: "saturate(1.05)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: "6%",
          bottom: "12%",
          width: "min(48vw, 420px)",
          height: "min(48vw, 420px)",
          borderRadius: "60% 40% 50% 50% / 45% 55% 45% 55%",
          background:
            "linear-gradient(200deg, rgba(198,161,91,0.7), rgba(123,196,168,0.35) 60%, transparent)",
          animation: "munafa-drift 18s ease-in-out infinite reverse",
        }}
      />
      <svg
        viewBox="0 0 640 420"
        style={{
          position: "absolute",
          right: "clamp(4%, 8vw, 12%)",
          top: "22%",
          width: "min(52vw, 560px)",
          opacity: 0.92,
          filter: "drop-shadow(0 30px 40px rgba(12,31,26,0.18))",
        }}
      >
        <rect x="40" y="40" width="560" height="320" rx="28" fill="#0c1f1a" />
        <rect x="64" y="72" width="200" height="18" rx="9" fill="#7bc4a8" />
        <rect x="64" y="110" width="320" height="12" rx="6" fill="#2f6f5e" opacity="0.7" />
        <rect x="64" y="140" width="280" height="12" rx="6" fill="#2f6f5e" opacity="0.45" />
        <g>
          <rect x="64" y="190" width="160" height="96" rx="16" fill="#1a4d3e" />
          <text x="84" y="240" fill="#e8f5ef" fontFamily="Sora, sans-serif" fontSize="28" fontWeight="600">
            12%
          </text>
          <text x="84" y="268" fill="#7bc4a8" fontFamily="Sora, sans-serif" fontSize="13">
            MUNA8F2A
          </text>
        </g>
        <g>
          <rect x="244" y="190" width="160" height="96" rx="16" fill="#24352f" />
          <text x="264" y="240" fill="#f3ebe0" fontFamily="Sora, sans-serif" fontSize="22" fontWeight="600">
            WhatsApp
          </text>
          <text x="264" y="268" fill="#c6a15b" fontFamily="Sora, sans-serif" fontSize="13">
            delivered 2s ago
          </text>
        </g>
        <rect
          x="64"
          y="310"
          width="480"
          height="22"
          rx="11"
          fill="url(#grad)"
          style={{ animation: "munafa-shimmer 3.5s linear infinite" }}
        />
        <defs>
          <linearGradient id="grad" x1="0" x2="1">
            <stop offset="0%" stopColor="#e07a5f" />
            <stop offset="50%" stopColor="#c6a15b" />
            <stop offset="100%" stopColor="#7bc4a8" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
