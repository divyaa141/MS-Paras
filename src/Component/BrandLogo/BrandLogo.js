import React from "react";
import "./BrandLogo.css";

export default function BrandLogo({ variant = "dark" }) {
  const isLight = variant === "light";

  return (
    <span className={`ps-brand-lockup ${isLight ? "is-light" : "is-dark"}`}>
      <svg
        className="ps-brand-emblem"
        viewBox="0 0 60 66"
        role="img"
        aria-label="M/S PARAS STONES emblem"
      >
        <path
          d="M30 4 L56 29 L51 33 L30 13 L9 33 L4 29 Z"
          fill={isLight ? "#f7f4ef" : "#1c1917"}
        />
        <g transform="translate(30, 38) rotate(45)">
          <rect x="-15" y="-15" width="13" height="3.2" rx="0.6" fill="#d94e28" />
          <rect x="-15" y="-10" width="13" height="3.2" rx="0.6" fill="#d94e28" />
          <rect x="-15" y="-5" width="13" height="3.2" rx="0.6" fill="#d94e28" />
          <rect x="2" y="-15" width="3.2" height="13" rx="0.6" fill="#d94e28" />
          <rect x="7" y="-15" width="3.2" height="13" rx="0.6" fill="#d94e28" />
          <rect x="12" y="-15" width="3.2" height="13" rx="0.6" fill="#d94e28" />
          <rect x="-15" y="2" width="3.2" height="13" rx="0.6" fill="#d94e28" />
          <rect x="-10" y="2" width="3.2" height="13" rx="0.6" fill="#d94e28" />
          <rect x="-5" y="2" width="3.2" height="13" rx="0.6" fill="#d94e28" />
          <rect x="2" y="2" width="13" height="3.2" rx="0.6" fill="#d94e28" />
          <rect x="2" y="7" width="13" height="3.2" rx="0.6" fill="#d94e28" />
          <rect x="2" y="12" width="13" height="3.2" rx="0.6" fill="#d94e28" />
        </g>
      </svg>
      <span className="ps-brand-text">
        <span className="ps-brand-title">M/S PARAS STONES</span>
        <span className="ps-brand-sub">MARBLES &bull; GRANITES &bull; TILES &bull; UPVC</span>
      </span>
    </span>
  );
}
