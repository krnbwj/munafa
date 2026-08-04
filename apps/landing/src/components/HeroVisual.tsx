/** Full-bleed atmospheric visual plane — cart→offer signal, not a floating card. */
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
          right: "-12%",
          top: "-8%",
          width: "min(78vw, 820px)",
          height: "min(78vw, 820px)",
          borderRadius: "46% 54% 48% 52% / 52% 44% 56% 48%",
          background:
            "radial-gradient(circle at 35% 40%, rgba(18,165,148,0.55), transparent 58%), linear-gradient(145deg, rgba(11,36,56,0.92) 0%, rgba(14,124,107,0.75) 55%, rgba(184,212,232,0.35) 100%)",
          animation: "munafa-drift 16s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: "4%",
          bottom: "-6%",
          width: "min(52vw, 480px)",
          height: "min(52vw, 480px)",
          borderRadius: "58% 42% 50% 50% / 42% 58% 42% 58%",
          background: "radial-gradient(circle, rgba(184,212,232,0.65), transparent 70%)",
          animation: "munafa-glow-soft 9s ease-in-out infinite",
        }}
      />
      <svg
        viewBox="0 0 720 520"
        style={{
          position: "absolute",
          right: "clamp(2%, 6vw, 10%)",
          top: "18%",
          width: "min(58vw, 620px)",
          opacity: 0.95,
        }}
      >
        <defs>
          <linearGradient id="signal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#12a594" />
            <stop offset="100%" stopColor="#b8d4e8" />
          </linearGradient>
        </defs>
        <path
          d="M60 360 C 160 120, 280 420, 380 200 S 560 80, 660 160"
          fill="none"
          stroke="url(#signal)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="420"
          style={{ animation: "munafa-pulse-line 3.8s ease-in-out infinite alternate" }}
        />
        <circle cx="60" cy="360" r="10" fill="#0e7c6b" />
        <circle cx="380" cy="200" r="14" fill="#12a594" />
        <circle cx="660" cy="160" r="18" fill="#07131f" stroke="#12a594" strokeWidth="3" />
        <text
          x="40"
          y="400"
          fill="#0b2438"
          fontFamily="Outfit, sans-serif"
          fontSize="18"
          fontWeight="600"
          opacity="0.75"
        >
          cart
        </text>
        <text
          x="340"
          y="180"
          fill="#07131f"
          fontFamily="Syne, sans-serif"
          fontSize="22"
          fontWeight="700"
        >
          12%
        </text>
        <text
          x="590"
          y="140"
          fill="#07131f"
          fontFamily="Outfit, sans-serif"
          fontSize="16"
          fontWeight="600"
        >
          offer
        </text>
      </svg>
    </div>
  );
}
