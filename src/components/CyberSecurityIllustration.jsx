import React from 'react';

export default function CyberSecurityIllustration() {
  const rightLines = [
    [100, 20, -15, 20, 2],
    [120, 35, -25, 25, 2.5],
    [140, 15, -10, 45, 2],
    [160, 40, -30, 20, 2.5],
    [180, 25, -15, 35, 2],
    [200, 45, -35, 25, 3],
    [220, 15, -10, 50, 2],
    [240, 30,  15, 40, 2.5],
    [260, 40,  25, 25, 3],
    [280, 20,  15, 45, 2],
    [300, 35,  25, 30, 2.5],
    [320, 15,  15, 35, 2],
    [340, 30,  25, 20, 2.5],
    [360, 10,  10, 25, 1.5],
  ];

  const extraDots = [
    [430, 100, 2], [460, 180, 1.5], [480, 130, 2],
    [410, 200, 2], [450, 260, 1.5], [470, 290, 2],
    [420, 320, 1.5], [450, 390, 1.5], [470, 420, 2], 
    [410, 450, 1.5],
  ];

  const renderHalfCircuits = () => {
    return (
      <g>
        {rightLines.map((line, i) => {
          const [startY, seg1, bend, seg3, dotSize] = line;
          
          let startX;
          if (startY < 100) startX = 410;
          else if (startY < 150) startX = 425;
          else if (startY < 250) startX = 430;
          else if (startY < 350) startX = 410;
          else startX = 380;
          
          const midX = startX + seg1;
          const midY = startY;
          
          const bendX = midX + Math.abs(bend);
          const bendY = startY + bend;
          
          const endX = bendX + seg3;
          const endY = bendY;
          
          return (
            <g key={i}>
              <path 
                d={`M ${startX} ${startY} L ${midX} ${midY} L ${bendX} ${bendY} L ${endX} ${endY}`} 
                fill="none"
                stroke="#103a66" 
                strokeWidth="1.2" 
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.8"
              />
              <circle cx={endX} cy={endY} r={dotSize} fill="#0077cc" opacity="0.9" />
              <circle cx={midX} cy={midY} r={1.2} fill="#103a66" opacity="0.6" />
              <circle cx={bendX} cy={bendY} r={1.2} fill="#103a66" opacity="0.6" />
            </g>
          );
        })}
        {extraDots.map((pos, i) => (
          <circle key={`extra-${i}`} cx={pos[0]} cy={pos[1]} r={pos[2]} fill="#103a66" opacity="0.6" />
        ))}
      </g>
    );
  };

  return (
    <div style={{
      width: '100%',
      maxWidth: 600,
      aspectRatio: '1/1',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {/* Background Glow */}
      <div style={{
        position: 'absolute',
        width: '50%',
        height: '50%',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0, 150, 255, 0.15) 0%, rgba(0, 0, 0, 0) 70%)',
        filter: 'blur(40px)',
        zIndex: 0,
        pointerEvents: 'none',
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
          <filter id="glow-heavy" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glow-light" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* --- Background Static Grid Dots --- */}
        <g opacity="0.2" fill="#00aaff">
           {Array.from({ length: 13 }).map((_, r) => 
             Array.from({ length: 13 }).map((_, c) => (
               <circle key={`${r}-${c}`} cx={40 * c + 10} cy={40 * r + 10} r="1" />
             ))
           )}
        </g>

        {/* --- Circuit Lines --- */}
        {renderHalfCircuits()}
        <g transform="translate(500, 0) scale(-1, 1)">
          {renderHalfCircuits()}
        </g>

        {/* ==================================================== */}
        {/* SHIELDS - EXACT VECTOR TRACE OF REFERENCE IMAGE      */}
        {/* ==================================================== */}
        
        {/* 1. Outer Thin Shield Line */}
        <path 
          d="M 250 55 Q 325 65 395 100 Q 395 265 250 385 Q 105 265 105 100 Q 175 65 250 55 Z" 
          fill="none" 
          stroke="#1a5a9a" 
          strokeWidth="2" 
        />

        {/* 2. Inner Glowing Shield (Thick) */}
        <path 
          d="M 250 80 Q 320 90 370 115 Q 370 260 250 360 Q 130 260 130 115 Q 180 90 250 80 Z" 
          fill="rgba(0, 150, 255, 0.04)" 
          stroke="#0088ff" 
          strokeWidth="4"
          filter="url(#glow-heavy)"
        />
        
        {/* Crisp inner outline for the glow */}
        <path 
          d="M 250 80 Q 320 90 370 115 Q 370 260 250 360 Q 130 260 130 115 Q 180 90 250 80 Z" 
          fill="none" 
          stroke="#99ccff" 
          strokeWidth="1.5"
          opacity="0.9"
        />

        {/* ==================================================== */}
        {/* PADLOCK - CENTERED ON NEW SHIELD GEOMETRY            */}
        {/* ==================================================== */}
        <g filter="url(#glow-light)">
          {/* Shackle Background */}
          <path 
            d="M 220 180 V 135 A 30 30 0 0 1 280 135 V 180" 
            fill="none" 
            stroke="#0a1a3a" 
            strokeWidth="12" 
            strokeLinecap="round"
          />
          {/* Shackle Glowing Outline */}
          <path 
            d="M 220 180 V 135 A 30 30 0 0 1 280 135 V 180" 
            fill="none" 
            stroke="#0088ff" 
            strokeWidth="7" 
            strokeLinecap="round"
          />
          {/* Shackle Inner Hollow */}
          <path 
            d="M 220 180 V 135 A 30 30 0 0 1 280 135 V 180" 
            fill="none" 
            stroke="#050d1a" 
            strokeWidth="3" 
            strokeLinecap="round"
          />

          {/* Lock Body */}
          <rect 
            x="195" 
            y="180" 
            width="110" 
            height="80" 
            rx="12" 
            fill="#11325c" 
            stroke="#0088ff" 
            strokeWidth="4" 
          />
          
          {/* Keyhole */}
          <path 
            d="M 250 212 C 245 212 241 216 241 221 C 241 225 243.5 228 247 229.5 L 245 242 L 255 242 L 253 229.5 C 256.5 228 259 225 259 221 C 259 216 255 212 250 212 Z" 
            fill="#030812" 
            stroke="#3399ff"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
