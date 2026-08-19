/* ============================================================
   Sastagram — icons.js
   Small inline SVG icon set, kept in one place so every page
   and component references the same visual language.
   ============================================================ */

(function (global) {
  "use strict";

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.8V20a1 1 0 0 0 1 1h4.2v-6.2h2.6V21h4.2a1 1 0 0 0 1-1V9.8"/></svg>',
    homeFilled: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2 2.5 11h2.7v9a1 1 0 0 0 1 1h4.6v-6.4h2.4V21h4.6a1 1 0 0 0 1-1v-9h2.7L12 3.2Z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.2"/><path d="m20.5 20.5-4.3-4.3"/></svg>',
    explore: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.2"/><path d="m15.3 8.7-2 4.6-4.6 2 2-4.6 4.6-2Z"/></svg>',
    exploreFilled: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2a9.8 9.8 0 1 0 0 19.6 9.8 9.8 0 0 0 0-19.6Zm3.9 6-2.1 4.9-4.9 2.1 2.1-4.9 4.9-2.1Z"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9.5a6 6 0 0 1 12 0c0 4.2 1.5 5.5 2 6.5H4c.5-1 2-2.3 2-6.5Z"/><path d="M10 19.5a2 2 0 0 0 4 0"/></svg>',
    bellFilled: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 9.5a6 6 0 0 1 12 0c0 4.2 1.5 5.5 2 6.5H4c.5-1 2-2.3 2-6.5Z"/><path d="M10 19.5a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>',
    plusSquare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M12 8.2v7.6M8.2 12h7.6"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.3" r="3.6"/><path d="M4.8 20c1-3.6 4-5.6 7.2-5.6s6.2 2 7.2 5.6"/></svg>',
    userFilled: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8.3" r="3.6"/><path d="M4.8 20c1-3.6 4-5.6 7.2-5.6s6.2 2 7.2 5.6Z"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.2s-7.6-4.6-9.9-9.3C.6 7.2 2.4 4 5.9 4c2 0 3.4 1 6.1 3.8C14.7 5 16.1 4 18.1 4c3.5 0 5.3 3.2 3.8 6.9-2.3 4.7-9.9 9.3-9.9 9.3Z"/></svg>',
    heartFilled: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.2s-7.6-4.6-9.9-9.3C.6 7.2 2.4 4 5.9 4c2 0 3.4 1 6.1 3.8C14.7 5 16.1 4 18.1 4c3.5 0 5.3 3.2 3.8 6.9-2.3 4.7-9.9 9.3-9.9 9.3Z"/></svg>',
    comment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.3c0 4.3-4 7.8-9 7.8a10 10 0 0 1-3.1-.5L3 21l1.5-4.2A7.6 7.6 0 0 1 3 12.3C3 8 7 4.5 12 4.5s9 3.5 9 7.8Z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-7-7 18-2.6-7.4L3 11Z"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.8h12v16.4l-6-4-6 4V3.8Z"/></svg>',
    bookmarkFilled: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 3.8h12v16.4l-6-4-6 4V3.8Z"/></svg>',
    verified: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.4 2 3.1-.6 1 3 2.9 1.3-.9 3 1.6 2.6-2.4 2.1.2 3.2-3.2.4-1.6 2.7-2.9-1.1-2.9 1.1-1.6-2.7-3.2-.4.2-3.2-2.4-2.1L4 13.7l-.9-3L6 9.4l1-3 3.1.6L12 2Zm4 7.4-1.2-1.3-3.4 3.4-1.5-1.5-1.2 1.3 2.7 2.7L16 9.4Z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4 17 5-5 3.5 3.5L17 10l3 3"/></svg>',
    logoMark: '<svg viewBox="0 0 40 40" fill="none"><defs><linearGradient id="sasta-ring" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7B2FF7"/><stop offset=".55" stop-color="#F72585"/><stop offset="1" stop-color="#FF9E42"/></linearGradient></defs><circle cx="20" cy="20" r="16" stroke="url(#sasta-ring)" stroke-width="4.4"/><circle cx="20" cy="20" r="5.4" fill="url(#sasta-ring)"/></svg>'
  };

  global.ICONS = ICONS;
})(window);
