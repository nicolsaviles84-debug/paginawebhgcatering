import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = "", size = 48 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`inline-block ${className}`}
      aria-label="HG Eleganza Logo"
    >
      <defs>
        {/* Golden Metallic Gradient */}
        <linearGradient id="goldGradientLogo" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B3922E" />
          <stop offset="25%" stopColor="#D4AF37" />
          <stop offset="50%" stopColor="#F9E8A2" />
          <stop offset="75%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8A6B18" />
        </linearGradient>

        {/* Elegant Cream/Ivory Gradient for HG Text */}
        <linearGradient id="ivoryGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FDFBF7" />
          <stop offset="100%" stopColor="#E6DEC9" />
        </linearGradient>
        
        {/* Drop Shadow for premium depth */}
        <filter id="logoShadow" x="-20%" y="-20%" width="140%" height="140%">
          <dropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.5" />
        </filter>
      </defs>

      {/* Main Dark Circular Background matching the uploaded image */}
      <circle cx="50" cy="50" r="48" fill="#0A0A0A" filter="url(#logoShadow)" />

      {/* Outer Golden Border Rings */}
      {/* Outermost thin border */}
      <circle cx="50" cy="50" r="45" fill="none" stroke="url(#goldGradientLogo)" strokeWidth="0.8" />
      
      {/* Main thicker gold border */}
      <circle cx="50" cy="50" r="42" fill="none" stroke="url(#goldGradientLogo)" strokeWidth="2.2" />

      {/* Inner Dotted Circle */}
      <circle
        cx="50"
        cy="50"
        r="36"
        fill="none"
        stroke="url(#goldGradientLogo)"
        strokeWidth="1.2"
        strokeDasharray="1.5,2.2"
        opacity="0.9"
      />

      {/* Elegant Interlocking Calligraphy "H" and "G" Monogram */}
      <g filter="url(#logoShadow)">
        {/* Let's draw the calligraphic H & G precisely to match the logo image */}
        {/* The H on the left with a sweeping elegant loop */}
        <text
          x="39"
          y="49"
          textAnchor="middle"
          fill="url(#ivoryGradient)"
          fontFamily="'Playfair Display', 'Cormorant Garamond', 'Georgia', serif"
          fontSize="32"
          fontWeight="300"
          fontStyle="italic"
          className="select-none"
        >
          H
        </text>

        {/* The G on the right, slightly lower and interlocking with the H */}
        <text
          x="58"
          y="54"
          textAnchor="middle"
          fill="url(#ivoryGradient)"
          fontFamily="'Playfair Display', 'Cormorant Garamond', 'Georgia', serif"
          fontSize="34"
          fontWeight="300"
          className="select-none"
        >
          G
        </text>
      </g>

      {/* "Eleganza" Premium Subtext */}
      <text
        x="50"
        y="67"
        textAnchor="middle"
        fill="url(#ivoryGradient)"
        fontFamily="'Inter', 'Montserrat', 'Helvetica Neue', sans-serif"
        fontSize="8"
        fontWeight="400"
        letterSpacing="0.8"
        className="select-none"
      >
        Eleganza
      </text>

      {/* Symmetrical Luxury Scroll Ornament at the bottom */}
      <g stroke="url(#goldGradientLogo)" strokeWidth="0.8" fill="none" strokeLinecap="round">
        {/* Center decorative infinity/loop details matching the image flourish */}
        <path d="M 44,73 Q 47,71 50,73 Q 53,71 56,73" />
        <path d="M 40,73 C 41.5,74.5 43.5,74.5 44,73" />
        <path d="M 60,73 C 58.5,74.5 56.5,74.5 56,73" />
        {/* Whisker curls */}
        <path d="M 37,73 Q 39,72 40,73" />
        <path d="M 63,73 Q 61,72 60,73" />
      </g>
    </svg>
  );
}
