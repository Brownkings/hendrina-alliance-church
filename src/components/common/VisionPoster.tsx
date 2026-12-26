import React from 'react';

interface VisionPosterProps {
  className?: string;
}

export const VisionPoster: React.FC<VisionPosterProps> = ({ className = '' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 600"
      role="img"
      aria-label="Hendrina Alliance Church — Follow Jesus, Find Freedom, Discover Purpose, Make a Difference and Share the same"
      className={`block w-full h-auto ${className}`}
      style={{ fontFamily: "'Outfit', 'Inter', system-ui, sans-serif" }}
    >
      {/* Clean edge-free warm cream canvas */}
      <rect width="600" height="600" fill="#EFECE6" />

      {/* Top Header */}
      <text
        x="300"
        y="74"
        textAnchor="middle"
        fill="#8E191B"
        fontSize="24"
        fontWeight="700"
        letterSpacing="4.2"
      >
        HENDRINA ALLIANCE
      </text>
      <text
        x="300"
        y="98"
        textAnchor="middle"
        fill="#8E191B"
        fontSize="12"
        fontWeight="600"
        letterSpacing="9.5"
      >
        CHURCH
      </text>

      {/* Row 1: Follow (blue pill) + Jesus */}
      <rect x="88" y="190" width="154" height="46" rx="23" fill="#18428A" />
      <text
        x="165"
        y="223"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="30"
        fontWeight="400"
        letterSpacing="0.3"
      >
        Follow
      </text>
      <text
        x="252"
        y="236"
        fill="#18428A"
        fontSize="96"
        fontWeight="600"
        letterSpacing="-1.5"
      >
        Jesus
      </text>

      {/* Row 2: Find (tucked right beneath Jesus) */}
      <text
        x="466"
        y="270"
        textAnchor="end"
        fill="#18428A"
        fontSize="36"
        fontWeight="400"
        letterSpacing="0.6"
      >
        Find
      </text>

      {/* Row 3: Freedom */}
      <text
        x="84"
        y="338"
        fill="#18428A"
        fontSize="90"
        fontWeight="600"
        letterSpacing="-1.5"
      >
        Freedom
      </text>

      {/* Row 4: Discover (tucked above Purpose) */}
      <text
        x="130"
        y="368"
        fill="#18428A"
        fontSize="28"
        fontWeight="400"
        letterSpacing="4"
      >
        Discover
      </text>

      {/* Row 5: Purpose */}
      <text
        x="82"
        y="428"
        fill="#18428A"
        fontSize="90"
        fontWeight="300"
        letterSpacing="0.4"
      >
        Purpose
      </text>

      {/* Row 6: Make a (crimson pill tucked beneath Purpose) */}
      <rect x="330" y="432" width="154" height="44" rx="22" fill="#8E191B" />
      <text
        x="407"
        y="463"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="28"
        fontWeight="400"
        letterSpacing="0.3"
      >
        Make a
      </text>

      {/* Row 7: Difference */}
      <text
        x="82"
        y="524"
        fill="#18428A"
        fontSize="83"
        fontWeight="300"
        letterSpacing="0.3"
      >
        Difference
      </text>

      {/* Row 8: and Share the same */}
      <text
        x="300"
        y="564"
        textAnchor="middle"
        fill="#18428A"
        fontSize="33"
        letterSpacing="1.6"
      >
        <tspan fontWeight="300">and </tspan>
        <tspan fontWeight="600">Share</tspan>
        <tspan fontWeight="300"> the same</tspan>
      </text>
    </svg>
  );
};
