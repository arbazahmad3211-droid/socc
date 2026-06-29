import React from 'react';

export default function CyberSecurityIllustration() {
  return (
    <div style={{
      width: '100%',
      maxWidth: 450,
      aspectRatio: '1/1',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {/* Dynamic ambient background glow */}
      <div style={{
        position: 'absolute',
        width: '70%',
        height: '70%',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(33, 150, 243, 0.25) 0%, rgba(255, 102, 0, 0.05) 50%, rgba(0,0,0,0) 100%)',
        filter: 'blur(30px)',
        zIndex: 0,
        pointerEvents: 'none',
        animation: 'ambient-pulse 8s infinite ease-in-out',
      }} />

      <svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          zIndex: 1,
          overflow: 'visible',
        }}
      >
        <defs>
          {/* Main neon blue glow filter */}
          <filter id="glow-blue" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Intense neon glow filter */}
          <filter id="glow-intense" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="12" result="blur1" />
            <feGaussianBlur stdDeviation="4" result="blur2" />
            <feMerge>
              <feMergeNode in="blur1" />
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Orange accent glow filter */}
          <filter id="glow-orange" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Linear Gradients */}
          <linearGradient id="shield-grad" x1="130" y1="90" x2="370" y2="410" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00bbf9" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#0052D4" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0a0a16" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id="shield-border-grad" x1="130" y1="90" x2="370" y2="410" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00f5d4" />
            <stop offset="50%" stopColor="#2196F3" />
            <stop offset="100%" stopColor="#ff6600" />
          </linearGradient>

          <linearGradient id="lock-body-grad" x1="195" y1="210" x2="305" y2="295" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0d1b3e" />
            <stop offset="100%" stopColor="#050a18" />
          </linearGradient>

          <linearGradient id="lock-shackle-grad" x1="210" y1="135" x2="290" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00f5d4" />
            <stop offset="50%" stopColor="#2196F3" />
            <stop offset="100%" stopColor="#1565C0" />
          </linearGradient>

          <linearGradient id="orange-glow-grad" x1="240" y1="240" x2="260" y2="275" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff9e00" />
            <stop offset="100%" stopColor="#ff6600" />
          </linearGradient>
        </defs>

        {/* ── BACKGROUND NEURAL CONNECTIONS & GRIDS ── */}
        <g opacity="0.15">
          {/* Concentric Radar Rings */}
          <circle cx="250" cy="250" r="180" stroke="#2196F3" strokeWidth="1" strokeDasharray="5 10" />
          <circle cx="250" cy="250" r="220" stroke="#00bbf9" strokeWidth="1" strokeDasharray="3 6" />
          <circle cx="250" cy="250" r="140" stroke="#00f5d4" strokeWidth="0.5" />
          {/* Crosshairs */}
          <line x1="250" y1="30" x2="250" y2="470" stroke="#2196F3" strokeWidth="0.5" strokeDasharray="4 8" />
          <line x1="30" y1="250" x2="470" y2="250" stroke="#2196F3" strokeWidth="0.5" strokeDasharray="4 8" />
        </g>

        {/* ── STATIC CIRCUIT TRACES (DARK BACKGROUND PATHS) ── */}
        <g stroke="rgba(33, 150, 243, 0.18)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Left Circuits */}
          <path id="t-left-1" d="M 140 150 L 80 150 L 50 180 L 10 180" />
          <path id="t-left-2" d="M 130 220 L 70 220 L 40 250 L 40 310 L 10 310" />
          <path id="t-left-3" d="M 145 300 L 95 300 L 70 340 L 20 340" />
          <path id="t-left-4" d="M 160 360 L 110 410 L 50 410" />

          {/* Right Circuits */}
          <path id="t-right-1" d="M 360 150 L 420 150 L 450 180 L 490 180" />
          <path id="t-right-2" d="M 370 220 L 430 220 L 460 250 L 460 310 L 490 310" />
          <path id="t-right-3" d="M 355 300 L 405 300 L 430 340 L 480 340" />
          <path id="t-right-4" d="M 340 360 L 290 410 L 230 410" />

          {/* Top Circuits */}
          <path id="t-top-1" d="M 220 95 L 220 50 L 180 20" />
          <path id="t-top-2" d="M 280 95 L 280 50 L 320 20" />
        </g>

        {/* ── ANIMATED DATA PULSES (FLOWING OVER CIRCUITS) ── */}
        <g stroke="url(#shield-border-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.85">
          {/* Left Flowing Pulses */}
          <path d="M 140 150 L 80 150 L 50 180 L 10 180" strokeDasharray="12 120" className="circuit-pulse-rev" />
          <path d="M 130 220 L 70 220 L 40 250 L 40 310 L 10 310" strokeDasharray="18 160" className="circuit-pulse-rev" style={{ animationDelay: '1.5s' }} />
          <path d="M 145 300 L 95 300 L 70 340 L 20 340" strokeDasharray="15 130" className="circuit-pulse-rev" style={{ animationDelay: '0.7s' }} />
          <path d="M 160 360 L 110 410 L 50 410" strokeDasharray="10 100" className="circuit-pulse-rev" style={{ animationDelay: '2.2s' }} />

          {/* Right Flowing Pulses */}
          <path d="M 360 150 L 420 150 L 450 180 L 490 180" strokeDasharray="12 120" className="circuit-pulse" />
          <path d="M 370 220 L 430 220 L 460 250 L 460 310 L 490 310" strokeDasharray="18 160" className="circuit-pulse" style={{ animationDelay: '1.2s' }} />
          <path d="M 355 300 L 405 300 L 430 340 L 480 340" strokeDasharray="15 130" className="circuit-pulse" style={{ animationDelay: '0.4s' }} />
          <path d="M 340 360 L 290 410 L 230 410" strokeDasharray="10 100" className="circuit-pulse" style={{ animationDelay: '1.8s' }} />

          {/* Top Flowing Pulses */}
          <path d="M 220 95 L 220 50 L 180 20" strokeDasharray="10 80" className="circuit-pulse-rev" style={{ animationDelay: '0.9s' }} />
          <path d="M 280 95 L 280 50 L 320 20" strokeDasharray="10 80" className="circuit-pulse" style={{ animationDelay: '0.3s' }} />
        </g>

        {/* ── CIRCUIT TERMINAL NODES (GLOWING DOTS) ── */}
        <g fill="#06080f" strokeWidth="2">
          {/* Pulsing Outer Nodes */}
          <circle cx="10" cy="180" r="4.5" stroke="#00f5d4" className="node-pulse" filter="url(#glow-blue)" />
          <circle cx="10" cy="310" r="4.5" stroke="#2196F3" className="node-pulse" style={{ animationDelay: '1.5s' }} filter="url(#glow-blue)" />
          <circle cx="20" cy="340" r="4.5" stroke="#00bbf9" className="node-pulse" style={{ animationDelay: '0.7s' }} filter="url(#glow-blue)" />
          <circle cx="50" cy="410" r="4.5" stroke="#ff6600" className="node-pulse" style={{ animationDelay: '2.2s' }} filter="url(#glow-orange)" />

          <circle cx="490" cy="180" r="4.5" stroke="#00f5d4" className="node-pulse" style={{ animationDelay: '0.5s' }} filter="url(#glow-blue)" />
          <circle cx="490" cy="310" r="4.5" stroke="#2196F3" className="node-pulse" style={{ animationDelay: '1.2s' }} filter="url(#glow-blue)" />
          <circle cx="480" cy="340" r="4.5" stroke="#00bbf9" className="node-pulse" style={{ animationDelay: '0.4s' }} filter="url(#glow-blue)" />
          <circle cx="230" cy="410" r="4.5" stroke="#ff6600" className="node-pulse" style={{ animationDelay: '1.8s' }} filter="url(#glow-orange)" />

          <circle cx="180" cy="20" r="4.5" stroke="#00f5d4" className="node-pulse" style={{ animationDelay: '0.9s' }} filter="url(#glow-blue)" />
          <circle cx="320" cy="20" r="4.5" stroke="#2196F3" className="node-pulse" style={{ animationDelay: '0.3s' }} filter="url(#glow-blue)" />
        </g>

        {/* ── THE SHIELD ── */}
        <g className="shield-container" style={{ transformOrigin: '250px 250px', animation: 'float 6s infinite ease-in-out' }}>
          
          {/* Inner ambient glow behind shield */}
          <path 
            d="M 250 90 L 370 120 C 370 250 330 350 250 410 C 170 350 130 250 130 120 Z" 
            fill="#2196F3"
            opacity="0.08"
            filter="url(#glow-intense)"
          />

          {/* Main Shield Body */}
          <path 
            d="M 250 90 L 370 120 C 370 250 330 350 250 410 C 170 350 130 250 130 120 Z" 
            fill="url(#shield-grad)" 
            stroke="url(#shield-border-grad)" 
            strokeWidth="3.5"
            className="shield-glow"
            filter="url(#glow-blue)"
          />

          {/* Shield Internal Cyber Lines / Tech Accents */}
          <path 
            d="M 250 110 L 350 135 C 350 230 315 315 250 370 C 185 315 150 230 150 135 Z" 
            stroke="rgba(0, 245, 212, 0.25)" 
            strokeWidth="1.5" 
            strokeDasharray="4 8"
            fill="none" 
          />

          {/* Central Vertical Tech Axis */}
          <line x1="250" y1="120" x2="250" y2="380" stroke="rgba(33, 150, 243, 0.15)" strokeWidth="1" />
          <line x1="170" y1="250" x2="330" y2="250" stroke="rgba(33, 150, 243, 0.15)" strokeWidth="1" />

          {/* Tech Hexagons / Faint circuit grids inside shield */}
          <polygon points="250,150 270,162 270,185 250,197 230,185 230,162" stroke="rgba(33, 150, 243, 0.2)" strokeWidth="1" fill="none" />
          <polygon points="250,300 270,312 270,335 250,347 230,335 230,312" stroke="rgba(33, 150, 243, 0.2)" strokeWidth="1" fill="none" />

          {/* ── THE SECURITY LOCK ── */}
          <g className="lock-container">
            {/* Shackle */}
            <path 
              d="M 215 210 V 175 C 215 152 230 135 250 135 C 270 135 285 152 285 210" 
              fill="none" 
              stroke="url(#lock-shackle-grad)" 
              strokeWidth="6" 
              strokeLinecap="round"
              filter="url(#glow-blue)"
              className="shackle-pulse"
            />
            {/* Shackle shadow/inner path */}
            <path 
              d="M 215 210 V 175 C 215 152 230 135 250 135 C 270 135 285 152 285 210" 
              fill="none" 
              stroke="#ffffff" 
              strokeWidth="1.5" 
              strokeOpacity="0.4"
              strokeLinecap="round"
            />

            {/* Lock Body */}
            <rect 
              x="195" 
              y="202" 
              width="110" 
              height="88" 
              rx="14" 
              fill="url(#lock-body-grad)" 
              stroke="url(#shield-border-grad)" 
              strokeWidth="2.5" 
              filter="url(#glow-blue)"
              style={{ transition: 'all 0.3s ease' }}
            />

            {/* Lock Body Tech Pattern (Horizontal status bars) */}
            <rect x="207" y="215" width="86" height="4" rx="2" fill="rgba(33, 150, 243, 0.2)" />
            <line x1="207" y1="275" x2="293" y2="275" stroke="rgba(0, 245, 212, 0.2)" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Keyhole (Futuristic glowing interface) */}
            <g filter="url(#glow-orange)">
              {/* Outer keyhole ring */}
              <circle cx="250" cy="245" r="9" stroke="url(#orange-glow-grad)" strokeWidth="1.5" fill="none" />
              {/* Center keyhole slot */}
              <path d="M 250 240 C 246 240 243 243 243 247 C 243 250 245.5 252 247 253 L 245 261 L 255 261 L 253 253 C 254.5 252 257 250 257 247 C 257 243 254 240 250 240 Z" fill="url(#orange-glow-grad)" />
            </g>
          </g>

          {/* Floating Data Bits inside shield */}
          <text x="165" y="180" fill="#00f5d4" fontSize="10" fontFamily="monospace" fontWeight="bold" opacity="0.3" className="floating-bit-slow">01</text>
          <text x="315" y="180" fill="#2196F3" fontSize="10" fontFamily="monospace" fontWeight="bold" opacity="0.3" className="floating-bit-fast">AI</text>
          <text x="160" y="310" fill="#2196F3" fontSize="9" fontFamily="monospace" fontWeight="bold" opacity="0.25" className="floating-bit-fast">SOC</text>
          <text x="310" y="310" fill="#ff6600" fontSize="9" fontFamily="monospace" fontWeight="bold" opacity="0.3" className="floating-bit-slow">10</text>
        </g>

        {/* ── ACCENT GLOWING HUD CORNERS ── */}
        <path d="M 30,60 L 30,30 L 60,30" stroke="#00f5d4" strokeWidth="2.5" strokeLinecap="round" filter="url(#glow-blue)" />
        <path d="M 470,60 L 470,30 L 440,30" stroke="#00f5d4" strokeWidth="2.5" strokeLinecap="round" filter="url(#glow-blue)" />
        <path d="M 30,440 L 30,470 L 60,470" stroke="#2196F3" strokeWidth="2.5" strokeLinecap="round" filter="url(#glow-blue)" />
        <path d="M 470,440 L 470,470 L 440,470" stroke="#ff6600" strokeWidth="2.5" strokeLinecap="round" filter="url(#glow-orange)" />
      </svg>

      {/* Embedded CSS animations for high performance */}
      <style>{`
        /* Ambient Background Pulse */
        @keyframes ambient-pulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.15); opacity: 1; }
        }

        /* Float animation for the entire shield and lock */
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(0.5deg); }
        }

        /* Forward circuit pulse (flowing left to right/top to bottom) */
        @keyframes circuit-flow {
          0% { stroke-dashoffset: 200; }
          100% { stroke-dashoffset: 0; }
        }
        .circuit-pulse {
          animation: circuit-flow 3.5s linear infinite;
        }

        /* Reverse circuit pulse (flowing into the shield) */
        @keyframes circuit-flow-rev {
          0% { stroke-dashoffset: -200; }
          100% { stroke-dashoffset: 0; }
        }
        .circuit-pulse-rev {
          animation: circuit-flow-rev 3.5s linear infinite;
        }

        /* Pulsing terminal nodes */
        @keyframes node-blink {
          0%, 100% { transform: scale(1); opacity: 0.5; stroke-width: 2px; }
          50% { transform: scale(1.3); opacity: 1; stroke-width: 3px; }
        }
        .node-pulse {
          transform-origin: center;
          animation: node-blink 2s infinite ease-in-out;
        }

        /* Breathing shield glow */
        @keyframes shield-breathe {
          0%, 100% { stroke-width: 3px; opacity: 0.9; }
          50% { stroke-width: 4px; opacity: 1; }
        }
        .shield-glow {
          animation: shield-breathe 4s infinite ease-in-out;
        }

        /* Pulsing lock shackle */
        @keyframes shackle-glow {
          0%, 100% { stroke-opacity: 0.8; }
          50% { stroke-opacity: 1; filter: drop-shadow(0 0 4px #00f5d4); }
        }
        .shackle-pulse {
          animation: shackle-glow 3s infinite ease-in-out;
        }

        /* Floating data items inside shield */
        @keyframes drift-slow {
          0%, 100% { transform: translateY(0px); opacity: 0.2; }
          50% { transform: translateY(-4px); opacity: 0.5; }
        }
        @keyframes drift-fast {
          0%, 100% { transform: translateY(0px); opacity: 0.25; }
          50% { transform: translateY(-6px); opacity: 0.6; }
        }
        .floating-bit-slow {
          animation: drift-slow 4.5s infinite ease-in-out;
        }
        .floating-bit-fast {
          animation: drift-fast 3s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
