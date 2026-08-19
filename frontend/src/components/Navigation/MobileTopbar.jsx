import React from "react";
import { Heart, MessageCircle } from "lucide-react";

export function MobileTopbar({ onOpenNotifications }) {
  return (
    <header className="mobile-topbar">
      <div className="mobile-topbar__brand">
        <svg viewBox="0 0 24 24" fill="none" width="24" height="24">
          <defs>
            <linearGradient id="igMobG" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#833AB4" />
              <stop offset="50%" stopColor="#FD1D1D" />
              <stop offset="100%" stopColor="#FCB045" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="6" stroke="url(#igMobG)" strokeWidth="2.2" />
          <circle cx="12" cy="12" r="4.5" stroke="url(#igMobG)" strokeWidth="2.2" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="url(#igMobG)" />
        </svg>
        <span className="mobile-topbar__word">Sastagram</span>
      </div>
      <div className="mobile-topbar__actions">
        <button type="button" className="icon-btn" onClick={onOpenNotifications} aria-label="Notifications">
          <Heart size={24} />
        </button>
      </div>
    </header>
  );
}
