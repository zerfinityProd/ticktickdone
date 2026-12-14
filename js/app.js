/**
 * TickTickDone — Quality Inspector & Purchase Checklists
 * Interactive Light App UI/UX (v5.5)
 */

(function () {
  'use strict';

  /* ==========================================================================
     01. SVG ICON LIBRARY
     ========================================================================== */
  const ICONS = {
    'furniture': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z"/><path d="M5 18v2"/><path d="M19 18v2"/></svg>',
    'electronics': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="12" x="3" y="4" rx="2"/><line x1="2" x2="22" y1="20" y2="20"/><line x1="12" x2="12" y1="16" y2="20"/></svg>',
    'automobiles': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>',
    'home-interior': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10.5 9-7.5 9 7.5V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/><path d="M19 8V5h-2v1.5"/></svg>',
    'jewelry': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9Z"/><path d="M11 3 8 9l4 12 4-12-3-6"/><path d="M2 9h20"/></svg>',
    'fashion': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>',
    'real-estate': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="18" x="3" y="3" rx="1"/><rect width="8" height="14" x="13" y="7" rx="1"/><line x1="7" y1="7" x2="7.01" y2="7"/><line x1="7" y1="11" x2="7.01" y2="11"/><line x1="7" y1="15" x2="7.01" y2="15"/><line x1="17" y1="11" x2="17.01" y2="11"/><line x1="17" y1="15" x2="17.01" y2="15"/></svg>',
    'solar-power': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    'contracts-services': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',

    'sofa': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 9V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2"/><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M4 18v3"/><path d="M20 18v3"/><path d="M12 5v6"/></svg>',
    'dining-table': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="3" rx="1"/><line x1="5" y1="10" x2="4" y2="20"/><line x1="19" y1="10" x2="20" y2="20"/><line x1="5" y1="13" x2="19" y2="13"/></svg>',
    'bed-mattress': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 12h18a2 2 0 0 1 2 2v6"/><path d="M2 18h20"/><path d="M6 12V9a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3"/></svg>',
    'wardrobe-closet': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="20" x="3" y="2" rx="2"/><line x1="12" x2="12" y1="2" y2="22"/><line x1="9" x2="9.01" y1="12" y2="12"/><line x1="15" x2="15.01" y1="12" y2="12"/></svg>',
    'office-chair': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h10a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M5 14h14a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1Z"/><line x1="12" y1="17" x2="12" y2="20"/><path d="m6 22 6-2 6 2"/><circle cx="5" cy="22" r="1"/><circle cx="19" cy="22" r="1"/></svg>',

    'smartphone': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2"/><line x1="11" x2="13" y1="18" y2="18"/></svg>',
    'used-smartphone': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2"/><path d="m9 11 2 2 4-4"/></svg>',
    'laptop': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></svg>',
    'television': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="4" rx="2"/><line x1="7" x2="17" y1="21" y2="21"/><line x1="12" x2="12" y1="18" y2="21"/></svg>',
    'washing-machine': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><circle cx="12" cy="13" r="5"/><circle cx="12" cy="13" r="2"/><line x1="7" y1="6" x2="9" y2="6"/></svg>',
    'refrigerator': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2"/><line x1="5" x2="19" y1="9" y2="9"/><line x1="8" x2="8" y1="5" y2="7"/><line x1="8" x2="8" y1="12" y2="15"/></svg>',
    'air-conditioner': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="9" rx="2"/><line x1="6" y1="9" x2="18" y2="9"/><line x1="18" y1="6" x2="18.01" y2="6"/><path d="M6 17a4 4 0 0 0 3-1.5"/><path d="M12 19a4 4 0 0 0 3-1.5"/><path d="M18 17a4 4 0 0 0 3-1.5"/></svg>',
    'digital-camera': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3.5"/></svg>',

    'new-car': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17h-1v-4c0-.6.4-1 1-1l2.5-4.5A2 2 0 0 1 8.2 6.5h4.8"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/><path d="M19 17h2c.6 0 1-.4 1-1v-2"/><path d="m19 2 .8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8Z"/></svg>',
    'used-car': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/><path d="M19 17h2c.6 0 1-.4 1-1v-3l-1.5-3.5"/><path d="M2 13v3c0 .6.4 1 1 1"/><path d="M4.5 12.5 7 8a1.5 1.5 0 0 1 1.3-.8h5.2"/><path d="m15 5 2.5 2.5L22 3"/></svg>',
    'two-wheeler': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/><path d="M5 17h4l4-8h4"/><path d="m15 9 3 4"/><path d="M17 6h2"/><path d="M9 17l3-8"/></svg>',
    'ev-vehicle': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',

    'paint': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="6" x="2" y="2" rx="2"/><path d="M10 8v2a2 2 0 0 0 2 2h3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1"/><rect width="4" height="6" x="12" y="16" rx="1"/></svg>',
    'tiles-flooring': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>',
    'modular-kitchen': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="8" width="20" height="13" rx="2"/><line x1="2" y1="8" x2="22" y2="8"/><line x1="12" y1="8" x2="12" y2="21"/><circle cx="7" cy="13" r="1"/><circle cx="17" cy="13" r="1"/></svg>',
    'curtains-blinds': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="2" y1="3" x2="22" y2="3"/><path d="M3 3c3 4 3 10 0 18"/><path d="M21 3c-3 4-3 10 0 18"/></svg>',
    'windows-doors': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/><path d="M3 12h18"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/></svg>',
    'water-purifier': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/><path d="m9 15 2 2 4-4"/></svg>',

    'gold-jewelry': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="7"/><path d="m10 7 2-3 2 3-2 2-2-2Z"/></svg>',
    'diamond-jewelry': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9Z"/><path d="M11 3 8 9l4 12 4-12-3-6"/><path d="M2 9h20"/></svg>',

    'formal-suit': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h4l4 5 4-5h4v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4Z"/><path d="m8 4 4 10 4-10"/></svg>',
    'leather-shoes': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 17h19a1 1 0 0 0 1-1c0-2-2-4.5-5-5-2-.3-3.5-2-5-3.5L10 6H7v5L4 13c-1.3.8-2 2-2 4Z"/><path d="M2 17v2a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-2"/></svg>',

    'flat-possession': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="12" r="2"/><path d="m13.5 13.5 3 3"/></svg>',
    'plot-land': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>',
    'rooftop-solar': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 9-8 9 8"/><path d="M6 14v6a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-6"/><line x1="9" y1="6" x2="15" y2="6"/><line x1="8" y1="8.5" x2="16" y2="8.5"/></svg>',
    'inverter-battery': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="12" x="4" y="6" rx="2"/><path d="M7 6V4"/><path d="M17 6V4"/><path d="m11 10-1.5 3h4L12 16"/></svg>',

    'rental-flat': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    'home-contractor': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M4 15v-3a6 6 0 0 1 6-6h0"/><path d="M14 6h0a6 6 0 0 1 6 6v3"/></svg>',
    'packers-movers': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
    'insurance-policy': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',

    // UI Utilities
    'search': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/></svg>',
    'check': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    'shield': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    'lightbulb': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',
    'share': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/></svg>',
    'reset': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
    'clipboard': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6"/><path d="M9 16h6"/></svg>',
    'calculator': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>',
    'printer': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>',
    'mic': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>',
    'trash': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
    'chevron-down': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    'plus': '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>'
  };

  function getIcon(key, fallbackKey = 'clipboard') {
    if (key === 'wardrobe') key = 'wardrobe-closet';
    return ICONS[key] || ICONS[fallbackKey] || ICONS['clipboard'];
  }

  /* ==========================================================================
     02. LANGUAGE / HINGLISH TRANSLATIONS & SHOWROOM SCRIPTS
     ========================================================================== */
  const UI_COPY = {
    en: {
      heroTag: 'India\'s Pre-Purchase Quality App',
      heroTitle: 'Verify before you pay. <span class="highlight-text">Zero showroom regrets.</span>',
      heroSub: 'Interactive checklists, live calculators, and invoice clauses so salespeople never fool you.',
      bundlesTitle: 'Life-Event Bundles',
      bundlesSub: 'Multi-product journeys for big milestones',
      selectTitle: 'Browse by Category',
      tabHome: 'Discover',
      tabCategories: 'Categories',
      tabActive: 'My Checks',
      tabShield: 'Bill Shield',
      askSalespersonLabel: 'Ask Salesperson:',
      billClausesBtn: 'Bill Clauses',
      getInvoiceClauses: 'Get Invoice Clauses',
      printReportBtn: 'PDF Report',
      promoTitle: 'Never Accept Verbal Promises in India',
      promoDesc: 'Showroom salespeople often promise 10-year warranties or genuine materials verbally. Use Bill Shield to lock specifications onto your invoice.',
      promoBtn: 'Open Bill Shield',
      quotesTitle: 'Showroom Price & Quote Comparison',
      quotesSub: 'Save quotes from multiple shops offline while visiting the market',
      addQuoteBtn: 'Save Quote',
      tipToggleLabel: 'Tip & Ask Script'
    },
    hinglish: {
      heroTag: 'Kharidne Se Pehle Quality Check App',
      heroTitle: 'Pay karne se pehle check karo. <span class="highlight-text">Zero dhoka.</span>',
      heroSub: 'Showroom wale sirf bolte hain, bill pe nahi likhte. Quality checklists, calculators aur pakke bill clauses yahan check karein.',
      bundlesTitle: 'Life-Event Bundles (Complete Sets)',
      bundlesSub: 'Naye ghar, rental shift, gaadi ya shaadi ki taiyari',
      selectTitle: 'Category Se Chunein',
      tabHome: 'Discover',
      tabCategories: 'Categories',
      tabActive: 'Meri Checks',
      tabShield: 'Bill Shield',
      askSalespersonLabel: 'Dukaandar Se Puchho:',
      billClausesBtn: 'Bill Clauses',
      getInvoiceClauses: 'Bill Pe Likhwao',
      printReportBtn: 'PDF Report',
      promoTitle: 'Kisi Ke Bolne Par Bharosa Mat Karo',
      promoDesc: 'Showroom wale 10-saal ki guarantee aur pure wood bol dete hain par bill pe nahi likhte. Bill Shield se exact terms likhwaayein.',
      promoBtn: 'Bill Shield Kholo',
      quotesTitle: 'Showroom Rates Compare Karein',
      quotesSub: 'Alag-alag dukaanon ka rate aur notes phone mein offline save karein',
      addQuoteBtn: 'Quote Save Karein',
      tipToggleLabel: 'Tip aur Sawaal'
    }
  };

  function getLang() {
    try {
      return localStorage.getItem('ttd_lang') === 'hinglish' ? 'hinglish' : 'en';
    } catch (e) {
      return 'en';
    }
  }

  function toggleLang() {
    const next = getLang() === 'en' ? 'hinglish' : 'en';
    try { localStorage.setItem('ttd_lang', next); } catch (e) {}
    updateLangUI();
    handleRoute();
    showToast(next === 'hinglish' ? '🇮🇳 Hinglish Mode On!' : '🇬🇧 English Mode On!');
  }

  function t(key) {
    const lang = getLang();
    return (UI_COPY[lang] && UI_COPY[lang][key]) || UI_COPY.en[key] || '';
  }

  function updateLangUI() {
    const lang = getLang();
    const btn = document.getElementById('btn-lang-toggle');
    if (btn) {
      btn.textContent = lang === 'hinglish' ? 'EN / हिं ✓' : 'EN | Hinglish';
      btn.classList.toggle('is-hinglish', lang === 'hinglish');
    }
    const navMap = {
      'tab-home': t('tabHome'),
      'tab-categories': t('tabCategories'),
      'tab-active': t('tabActive'),
      'tab-shield': t('tabShield')
    };
    Object.entries(navMap).forEach(([id, label]) => {
      const el = document.querySelector(`#${id} .tab-label`);
      if (el) el.textContent = label;
    });
  }

  function getAskSalespersonPrompt(item) {
    const lang = getLang();
    const title = item.title || '';
    if (lang === 'hinglish') {
      return `"Bhaiya, ${title} ke baare mein exact specification aur warranty kya aap tax invoice/estimate pe likh ke aur stamp laga ke doge?"`;
    }
    return `"Could you please write the exact specification and warranty for '${title}' on our official estimate/invoice?"`;
  }

  /* ==========================================================================
     03. AUDIO & HAPTIC INTERACTION
     ========================================================================== */
  function playPopSound() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(840, ctx.currentTime + 0.07);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) {}

    if (navigator.vibrate) {
      try { navigator.vibrate(12); } catch (e) {}
    }
  }

  /* ==========================================================================
     04. DATA ACCESS HELPERS
     ========================================================================== */
  function getAppData() {
    return window.APP_DATA || { categories: [], bundles: [] };
  }

  function getCategories() {
    return getAppData().categories || [];
  }

  function getBundles() {
    return getAppData().bundles || [];
  }

  function getCategory(categoryId) {
    return getCategories().find(c => c.id === categoryId) || null;
  }

  function getProduct(categoryId, productId) {
    const category = getCategory(categoryId);
    if (!category) return { category: null, product: null };
    const product = (category.products || []).find(p => p.id === productId) || null;
    return { category, product };
  }

  function getAllProducts() {
    const results = [];
    getCategories().forEach(cat => {
      (cat.products || []).forEach(prod => {
        results.push({ ...prod, categoryId: cat.id, categoryName: cat.name, categoryColor: cat.color });
      });
    });
    return results;
  }

  /* ==========================================================================
     05. LOCALSTORAGE STATE (Checklists + Custom Items + Shop Quotes)
     ========================================================================== */
  function storageKey(categoryId, productId) {
    return `ttd_checklist_${categoryId}_${productId}`;
  }

  function customItemsKey(categoryId, productId) {
    return `ttd_custom_${categoryId}_${productId}`;
  }

  function quotesStorageKey(categoryId, productId) {
    return `ttd_quotes_${categoryId}_${productId}`;
  }

  function getCustomItems(categoryId, productId) {
    try {
      const raw = localStorage.getItem(customItemsKey(categoryId, productId));
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function addCustomItem(categoryId, productId, title) {
    const items = getCustomItems(categoryId, productId);
    items.push({
      id: 'custom-' + Date.now().toString(36),
      title: title,
      description: 'Personal showroom checkpoint added by you.',
      priority: 'high',
      isCustom: true
    });
    try {
      localStorage.setItem(customItemsKey(categoryId, productId), JSON.stringify(items));
    } catch (e) {}
    return items;
  }

  function deleteCustomItem(categoryId, productId, itemId) {
    const items = getCustomItems(categoryId, productId).filter(i => i.id !== itemId);
    try {
      localStorage.setItem(customItemsKey(categoryId, productId), JSON.stringify(items));
    } catch (e) {}
    const checkedSet = getCheckedItems(categoryId, productId);
    if (checkedSet.has(itemId)) {
      checkedSet.delete(itemId);
      setCheckedItems(categoryId, productId, checkedSet);
    }
  }

  function getMergedChecklist(categoryId, product) {
    const base = (product && product.checklist) ? product.checklist : [];
    const custom = getCustomItems(categoryId, product ? product.id : '');
    return [...base, ...custom];
  }

  function getCheckedItems(categoryId, productId) {
    try {
      const val = localStorage.getItem(storageKey(categoryId, productId));
      return val ? new Set(JSON.parse(val)) : new Set();
    } catch (e) {
      return new Set();
    }
  }

  function setCheckedItems(categoryId, productId, checkedSet) {
    try {
      localStorage.setItem(storageKey(categoryId, productId), JSON.stringify(Array.from(checkedSet)));
      updateGlobalActiveBadge();
    } catch (e) {}
  }

  function toggleItem(categoryId, productId, itemId) {
    const set = getCheckedItems(categoryId, productId);
    const wasChecked = set.has(itemId);
    if (wasChecked) {
      set.delete(itemId);
    } else {
      set.add(itemId);
      playPopSound();
    }
    setCheckedItems(categoryId, productId, set);
    return !wasChecked;
  }

  function resetChecklist(categoryId, productId) {
    try {
      localStorage.removeItem(storageKey(categoryId, productId));
      updateGlobalActiveBadge();
    } catch (e) {}
  }

  function getProgress(categoryId, productId) {
    const { product } = getProduct(categoryId, productId);
    if (!product) return { checked: 0, total: 0, percentage: 0, highTotal: 0, highRemaining: 0 };
    const merged = getMergedChecklist(categoryId, product);
    const total = merged.length;
    const checkedSet = getCheckedItems(categoryId, productId);
    const checked = merged.filter(i => checkedSet.has(i.id)).length;
    const percentage = total > 0 ? Math.round((checked / total) * 100) : 0;
    const highItems = merged.filter(i => (i.priority || '').toLowerCase() === 'high');
    const highRemaining = highItems.filter(i => !checkedSet.has(i.id)).length;
    return { checked, total, percentage, highTotal: highItems.length, highRemaining };
  }

  function getQuotes(categoryId, productId) {
    try {
      const raw = localStorage.getItem(quotesStorageKey(categoryId, productId));
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveQuote(categoryId, productId, quote) {
    const quotes = getQuotes(categoryId, productId);
    quotes.unshift({
      id: Date.now().toString(36),
      shop: quote.shop,
      price: Number(quote.price) || 0,
      note: quote.note || '',
      date: new Date().toLocaleDateString('en-IN')
    });
    try {
      localStorage.setItem(quotesStorageKey(categoryId, productId), JSON.stringify(quotes));
    } catch (e) {}
    return quotes;
  }

  function deleteQuote(categoryId, productId, quoteId) {
    const quotes = getQuotes(categoryId, productId).filter(q => q.id !== quoteId);
    try {
      localStorage.setItem(quotesStorageKey(categoryId, productId), JSON.stringify(quotes));
    } catch (e) {}
    return quotes;
  }

  function getActiveChecklists() {
    const active = [];
    getCategories().forEach(cat => {
      (cat.products || []).forEach(prod => {
        const { checked, total, percentage, highRemaining } = getProgress(cat.id, prod.id);
        if (checked > 0) {
          active.push({
            categoryId: cat.id,
            categoryName: cat.name,
            categoryColor: cat.color,
            productId: prod.id,
            productName: prod.name,
            productIcon: prod.icon || prod.id,
            productImage: prod.image,
            checked,
            total,
            percentage,
            highRemaining
          });
        }
      });
    });
    return active;
  }

  function updateGlobalActiveBadge() {
    const active = getActiveChecklists();
    const count = active.length;
    const pill = document.getElementById('active-checks-count');
    const badge = document.getElementById('nav-active-badge');
    const indicator = document.getElementById('app-active-indicator');

    if (pill) {
      pill.textContent = count === 1 ? '1 Active' : `${count} Active`;
    }
    if (badge) {
      if (count > 0) {
        badge.textContent = count;
        badge.hidden = false;
      } else {
        badge.hidden = true;
      }
    }
    if (indicator) {
      indicator.style.display = count > 0 ? 'inline-flex' : 'none';
    }
  }

  /* ==========================================================================
     06. BILL PROTECTION CLAUSE GENERATOR & BUNDLE MODAL
     ========================================================================== */
  function generateBillClauses(categoryId, productId) {
    const { category, product } = getProduct(categoryId, productId);
    if (!product) return '';

    const checklist = getMergedChecklist(categoryId, product);
    const highPriority = checklist.filter(i => (i.priority || '').toLowerCase() === 'high');
    const selectedPoints = highPriority.length > 0 ? highPriority : checklist.slice(0, 6);

    let clauses = `🛡️ TICKTICKDONE BUYER PROTECTION CLAUSES\nProduct: ${product.name} (${category ? category.name : ''})\n`;
    clauses += `Date: ${new Date().toLocaleDateString('en-IN')}\n\n`;
    clauses += `IMPORTANT: Require the salesperson to record and sign these exact technical specifications on the estimate/bill before making any payment:\n\n`;

    selectedPoints.forEach((item, idx) => {
      clauses += `${idx + 1}. ${item.title}:\n`;
      clauses += `   • Specification: ${item.description}\n`;
      if (item.proTip) {
        clauses += `   • Contractual Guarantee: ${item.proTip}\n`;
      }
      clauses += `\n`;
    });

    clauses += `DISCLAIMER: Verbal assurances have no legal validity in consumer disputes. Ensure this is stamped on the official tax invoice.\nGenerated via TickTickDone (https://ticktickdone.zerfinity.com/)`;
    return clauses;
  }

  function openBillShieldModal(categoryId, productId) {
    const { product } = getProduct(categoryId, productId);
    if (!product) return;

    const toastEl = document.getElementById('toast');
    if (toastEl) toastEl.classList.remove('show');

    const modal = document.getElementById('bill-shield-modal');
    const title = document.getElementById('bill-modal-title');
    const body = document.getElementById('bill-modal-body');
    const btnWhatsapp = document.getElementById('btn-whatsapp-bill-clauses');

    const clausesText = generateBillClauses(categoryId, productId);

    if (title) title.textContent = `Bill Protection: ${product.name}`;
    if (body) {
      body.innerHTML = `
        <div class="bill-clauses-preview">
          <div class="bill-clauses-banner">
            <span>⚠️ Don't accept verbal promises. Show or send these clauses to the store salesperson:</span>
          </div>
          <pre class="bill-clauses-code">${escapeHtml(clausesText)}</pre>
        </div>
      `;
    }

    if (btnWhatsapp) {
      const whatsappText = encodeURIComponent(clausesText);
      btnWhatsapp.href = `https://api.whatsapp.com/send?text=${whatsappText}`;
    }

    window._currentBillClauses = clausesText;

    if (modal) {
      modal.hidden = false;
      modal.classList.add('show');
    }
  }

  function closeBillShieldModal() {
    const modal = document.getElementById('bill-shield-modal');
    if (modal) {
      modal.classList.remove('show');
      modal.hidden = true;
    }
  }

  function openBundleModal(bundleId) {
    const bundle = getBundles().find(b => b.id === bundleId);
    if (!bundle) return;

    const toastEl = document.getElementById('toast');
    if (toastEl) toastEl.classList.remove('show');

    const modal = document.getElementById('bundle-modal');
    const title = document.getElementById('bundle-modal-title');
    const sub = document.getElementById('bundle-modal-subtitle');
    const body = document.getElementById('bundle-modal-body');

    if (title) title.textContent = bundle.title;
    if (sub) sub.textContent = bundle.subtitle;

    if (body) {
      const rowsHtml = bundle.items.map(ref => {
        const { category, product } = getProduct(ref.categoryId, ref.productId);
        if (!category || !product) return '';
        const { checked, total, percentage } = getProgress(category.id, product.id);
        return `
          <a href="#/category/${category.id}/${product.id}" class="bundle-item-row" data-bundle-jump="1">
            <img src="${product.image}" alt="${escapeHtml(product.name)}" class="bundle-item-thumb">
            <div class="bundle-item-info">
              <span class="bundle-item-cat" style="color: ${category.color}">${escapeHtml(category.name)}</span>
              <strong class="bundle-item-name">${escapeHtml(product.name)}</strong>
              <div class="bundle-item-bar-row">
                <div class="bundle-item-track"><div class="bundle-item-fill" style="width: ${percentage}%; background: ${category.color}"></div></div>
                <span class="bundle-item-pct">${checked}/${total}</span>
              </div>
            </div>
            <span class="bundle-item-arrow">&rarr;</span>
          </a>
        `;
      }).join('');
      body.innerHTML = `<div class="bundle-items-list">${rowsHtml}</div>`;
    }

    if (modal) {
      modal.hidden = false;
      modal.classList.add('show');
    }
  }

  function closeBundleModal() {
    const modal = document.getElementById('bundle-modal');
    if (modal) {
      modal.classList.remove('show');
      modal.hidden = true;
    }
  }

  /* ==========================================================================
     07. INTERACTIVE LIGHT CALCULATORS (Gold, AC, Solar, Water Purifier)
     ========================================================================== */
  function renderCalculatorWidget(productId) {
    if (productId === 'gold-jewelry') {
      return `
        <div class="calc-card calc-gold" id="calc-widget" data-calc-type="gold">
          <div class="calc-header">
            <span class="calc-icon">${getIcon('calculator')}</span>
            <div>
              <h3>Gold Bill & Making Charge Verifier</h3>
              <p>Spot inflated making charges, stone-weight billing & wrong GST instantly</p>
            </div>
          </div>
          <div class="calc-inputs-grid">
            <label class="calc-field">
              <span>22K Gold Rate (₹ / gm)</span>
              <input type="number" id="calc-gold-rate" value="7200" min="1000" step="50">
            </label>
            <label class="calc-field">
              <span>Net Gold Weight (gm)</span>
              <input type="number" id="calc-gold-weight" value="10" min="0.5" step="0.5">
            </label>
            <label class="calc-field">
              <span>Quoted Making (%)</span>
              <input type="number" id="calc-gold-making" value="14" min="0" max="50" step="0.5">
            </label>
            <label class="calc-field">
              <span>Jeweler Quote (₹ optional)</span>
              <input type="number" id="calc-gold-quote" placeholder="e.g. 88000" min="0" step="100">
            </label>
          </div>
          <div class="calc-result-box" id="calc-gold-output"></div>
        </div>
      `;
    }

    if (productId === 'air-conditioner') {
      return `
        <div class="calc-card calc-ac" id="calc-widget" data-calc-type="ac">
          <div class="calc-header">
            <span class="calc-icon">${getIcon('calculator')}</span>
            <div>
              <h3>AC Tonnage & Heat-Load Estimator</h3>
              <p>Avoid buying an undersized AC that runs continuously and spikes your bill</p>
            </div>
          </div>
          <div class="calc-inputs-grid">
            <label class="calc-field">
              <span>Room Area (Sq Ft)</span>
              <input type="number" id="calc-ac-sqft" value="150" min="50" max="600" step="10">
            </label>
            <label class="calc-field">
              <span>Floor / Roof Exposure</span>
              <select id="calc-ac-floor">
                <option value="0">Middle Floor (Shaded)</option>
                <option value="0.2">Top Floor (Direct Roof Sun)</option>
              </select>
            </label>
            <label class="calc-field">
              <span>West / Afternoon Sun Window?</span>
              <select id="calc-ac-sun">
                <option value="0">No / Heavy Curtains</option>
                <option value="0.15">Yes (Large Glass / Direct Sun)</option>
              </select>
            </label>
          </div>
          <div class="calc-result-box" id="calc-ac-output"></div>
        </div>
      `;
    }

    if (productId === 'rooftop-solar') {
      return `
        <div class="calc-card calc-solar" id="calc-widget" data-calc-type="solar">
          <div class="calc-header">
            <span class="calc-icon">${getIcon('calculator')}</span>
            <div>
              <h3>PM Surya Ghar Solar Subsidy & Size Estimator</h3>
              <p>Calculate recommended kW, roof space needed, and eligible central subsidy</p>
            </div>
          </div>
          <div class="calc-inputs-grid">
            <label class="calc-field">
              <span>Avg Monthly Electricity Bill (₹)</span>
              <input type="number" id="calc-solar-bill" value="3200" min="500" max="50000" step="200">
            </label>
            <label class="calc-field">
              <span>Shadow-Free Roof Area (Sq Ft)</span>
              <input type="number" id="calc-solar-roof" value="350" min="50" max="5000" step="25">
            </label>
          </div>
          <div class="calc-result-box" id="calc-solar-output"></div>
        </div>
      `;
    }

    if (productId === 'water-purifier') {
      return `
        <div class="calc-card calc-water" id="calc-widget" data-calc-type="water">
          <div class="calc-header">
            <span class="calc-icon">${getIcon('calculator')}</span>
            <div>
              <h3>Tap Water TDS Technology Advisor</h3>
              <p>Enter your raw water TDS (ppm) so salespeople don't sell an unnecessary RO</p>
            </div>
          </div>
          <div class="calc-inputs-grid">
            <label class="calc-field">
              <span>Raw Tap / Borewell TDS (ppm)</span>
              <input type="number" id="calc-water-tds" value="350" min="20" max="3000" step="10">
            </label>
          </div>
          <div class="calc-result-box" id="calc-water-output"></div>
        </div>
      `;
    }

    return '';
  }

  function updateCalculatorResults() {
    const widget = document.getElementById('calc-widget');
    if (!widget) return;
    const type = widget.dataset.calcType;

    if (type === 'gold') {
      const rate = Number(document.getElementById('calc-gold-rate')?.value) || 0;
      const weight = Number(document.getElementById('calc-gold-weight')?.value) || 0;
      const makingPct = Number(document.getElementById('calc-gold-making')?.value) || 0;
      const quote = Number(document.getElementById('calc-gold-quote')?.value) || 0;

      const metalVal = rate * weight;
      const makingVal = metalVal * (makingPct / 100);
      const gst = (metalVal + makingVal) * 0.03;
      const fairTotal = Math.round(metalVal + makingVal + gst);

      let verdict = '';
      if (quote > 0) {
        const diff = quote - fairTotal;
        if (diff > 1500) {
          verdict = `<div class="calc-verdict warn">⚠️ Quote is <strong>₹${diff.toLocaleString('en-IN')} higher</strong> than calculated bill — ask for exact stone-weight & making breakup!</div>`;
        } else if (diff < -500) {
          verdict = `<div class="calc-verdict good">✅ Good deal! ₹${Math.abs(diff).toLocaleString('en-IN')} below estimate — verify 22K purity & HUID in BIS Care app.</div>`;
        } else {
          verdict = `<div class="calc-verdict good">✅ Quote matches transparent 3% GST calculation.</div>`;
        }
      }
      const out = document.getElementById('calc-gold-output');
      if (out) {
        out.innerHTML = `
          <div class="calc-metrics">
            <div><span>Metal Value</span><strong>₹${Math.round(metalVal).toLocaleString('en-IN')}</strong></div>
            <div><span>Making (${makingPct}%)</span><strong>₹${Math.round(makingVal).toLocaleString('en-IN')}</strong></div>
            <div><span>3% GST</span><strong>₹${Math.round(gst).toLocaleString('en-IN')}</strong></div>
            <div class="calc-total"><span>Expected Bill</span><strong>₹${fairTotal.toLocaleString('en-IN')}</strong></div>
          </div>
          ${verdict}
        `;
      }
    } else if (type === 'ac') {
      const sqft = Number(document.getElementById('calc-ac-sqft')?.value) || 120;
      const floorPenalty = Number(document.getElementById('calc-ac-floor')?.value) || 0;
      const sunPenalty = Number(document.getElementById('calc-ac-sun')?.value) || 0;

      const baseTons = sqft / 125;
      const effectiveTons = baseTons * (1 + floorPenalty + sunPenalty);
      let rec = '1.0 Ton';
      if (effectiveTons > 1.7) rec = '2.0 Ton';
      else if (effectiveTons > 1.15) rec = '1.5 Ton';

      const out = document.getElementById('calc-ac-output');
      if (out) {
        out.innerHTML = `
          <div class="calc-metrics">
            <div><span>Recommended Capacity</span><strong>${rec} Dual-Inverter</strong></div>
            <div><span>Target BEE Rating</span><strong>ISEER ≥ 5.0 (5-Star)</strong></div>
            <div><span>Mandatory Spec</span><strong>100% Inner-Grooved Copper</strong></div>
          </div>
        `;
      }
    } else if (type === 'solar') {
      const bill = Number(document.getElementById('calc-solar-bill')?.value) || 0;
      const roof = Number(document.getElementById('calc-solar-roof')?.value) || 0;

      const kwNeeded = Math.max(1, Math.min(10, Math.round(bill / 950)));
      const roofRequired = kwNeeded * 90;
      let subsidy = 0;
      if (kwNeeded === 1) subsidy = 30000;
      else if (kwNeeded === 2) subsidy = 60000;
      else if (kwNeeded >= 3) subsidy = 78000;

      const roofOk = roof >= roofRequired;
      const out = document.getElementById('calc-solar-output');
      if (out) {
        out.innerHTML = `
          <div class="calc-metrics">
            <div><span>Recommended Plant</span><strong>${kwNeeded} kW On-Grid (DCR)</strong></div>
            <div><span>PM Surya Ghar Subsidy</span><strong>₹${subsidy.toLocaleString('en-IN')}</strong></div>
            <div><span>Est. Roof Needed</span><strong>${roofRequired} sq ft ${roofOk ? '✅ Fits' : '⚠️ Tight'}</strong></div>
          </div>
        `;
      }
    } else if (type === 'water') {
      const tds = Number(document.getElementById('calc-water-tds')?.value) || 0;
      let verdict = '';
      if (tds < 300) {
        verdict = `<div class="calc-verdict good">✅ <strong>Choose UV + UF Purifier only!</strong> Your TDS (${tds} ppm) is well under BIS safe limit (500 ppm). An RO will waste 70% water and strip healthy minerals.</div>`;
      } else if (tds <= 500) {
        verdict = `<div class="calc-verdict good">⚡ <strong>UF + UV (or RO with TDS Controller):</strong> TDS (${tds} ppm) is borderline. Test hardness; if water tastes sweet, UV+UF suffices.</div>`;
      } else {
        verdict = `<div class="calc-verdict warn">🛡️ <strong>Mandatory RO + UV + UF:</strong> High TDS (${tds} ppm). Insist on genuine Dow Filmtec / Dupont TFC membrane & SS304 tank.</div>`;
      }
      const out = document.getElementById('calc-water-output');
      if (out) out.innerHTML = verdict;
    }
  }

  /* ==========================================================================
     08. HTML ESCAPE & UTILITIES
     ========================================================================== */
  function escapeHtml(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function showToast(message, duration = 2600) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }

  function launchConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    container.innerHTML = '';
    const colors = ['#10b981', '#3b82f6', '#f97316', '#8b5cf6', '#eab308', '#ec4899'];
    for (let i = 0; i < 48; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = `${Math.random() * 100}%`;
      el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      el.style.animationDelay = `${Math.random() * 0.4}s`;
      el.style.animationDuration = `${1.2 + Math.random() * 1.2}s`;
      container.appendChild(el);
    }
    setTimeout(() => {
      container.innerHTML = '';
    }, 3000);
  }

  function setPageMeta(title, description) {
    document.title = title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl && description) descEl.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
  }

  function setView(html, preserveScroll = false) {
    const main = document.getElementById('main-content');
    if (!main) return;
    const prevScroll = window.scrollY;
    main.innerHTML = html;
    if (preserveScroll) {
      window.scrollTo({ top: prevScroll, left: 0, behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
    updateCalculatorResults();
  }

  function renderProgressRingSvg(percentage, color = '#10b981') {
    const r = 13;
    const circ = 2 * Math.PI * r;
    const offset = circ - (percentage / 100) * circ;
    return `
      <svg class="progress-ring-svg" viewBox="0 0 34 34" width="34" height="34" aria-hidden="true">
        <circle class="ring-bg" cx="17" cy="17" r="${r}" fill="none" stroke-width="3.5"></circle>
        <circle class="ring-fg" cx="17" cy="17" r="${r}" fill="none" stroke="${color}" stroke-width="3.5"
          stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" stroke-linecap="round"></circle>
      </svg>
    `;
  }

  /* ==========================================================================
     09. VIEW RENDERERS
     ========================================================================== */
  let currentHomeCategoryFilter = 'all';

  function buildProductCardHtml(prod) {
    const { checked, total, percentage } = getProgress(prod.categoryId, prod.id);
    const isStarted = checked > 0;
    const isComplete = total > 0 && checked === total;

    const footerHtml = isStarted ? `
      <div class="card-progress-wrap">
        <div class="card-progress-info">
          <span class="card-progress-text">${checked}/${total} done</span>
          <span class="card-progress-pct">${percentage}%</span>
        </div>
        <div class="card-progress-track">
          <div class="card-progress-fill" style="width: ${percentage}%; background-color: ${isComplete ? '#10b981' : prod.categoryColor};"></div>
        </div>
      </div>
    ` : `
      <div class="card-meta-row">
        <span class="card-checks-count">${total} Checks</span>
        <span class="card-action-hint">Open &rarr;</span>
      </div>
    `;

    return `
      <article class="interactive-product-card" data-category-id="${prod.categoryId}" data-product-id="${prod.id}" tabindex="0" role="button">
        <div class="card-image-hero" style="background: linear-gradient(135deg, ${prod.categoryColor}22 0%, #e2e8f0 100%);">
          <img src="${prod.image}" alt="${escapeHtml(prod.name)}" class="card-img" loading="lazy" onerror="this.style.opacity='0'">
          <div class="card-img-scrim"></div>
          <span class="card-category-badge" style="background-color: ${prod.categoryColor};">
            ${getIcon(prod.icon || prod.id)}
          </span>
          ${isComplete ? `<span class="card-status-badge complete">🛡️ Ready</span>` : ''}
          ${isStarted && !isComplete ? `<span class="card-status-badge in-progress">${percentage}%</span>` : ''}
        </div>
        <div class="card-body">
          <h3 class="card-title">${escapeHtml(prod.name)}</h3>
          <p class="card-description">${escapeHtml(prod.description || '')}</p>
          ${footerHtml}
        </div>
      </article>
    `;
  }

  function renderHome(preserveScroll = false) {
    setActiveNav('home');
    setPageMeta(
      'TickTickDone — Smart Purchase Inspector & Buyer Checklists',
      'Inspect quality and ensure salespeople don\'t mislead you. Interactive checklists, calculators, and bill clauses.'
    );

    const categories = getCategories();
    const allProducts = getAllProducts();
    const bundles = getBundles();
    const totalCheckpoints = allProducts.reduce((acc, p) => acc + (p.checklist ? p.checklist.length : 0), 0);

    // Quick-jump popular items directly in the light welcome strip (crisp SVG icons)
    const quickPicks = [
      { cat: 'furniture', prod: 'sofa', icon: 'sofa', color: '#10b981', label: 'Sofa' },
      { cat: 'automobiles', prod: 'new-car', icon: 'new-car', color: '#f97316', label: 'New Car PDI' },
      { cat: 'jewelry', prod: 'gold-jewelry', icon: 'gold-jewelry', color: '#eab308', label: '22K Gold' },
      { cat: 'real-estate', prod: 'flat-possession', icon: 'flat-possession', color: '#0d9488', label: 'Flat Handover' },
      { cat: 'electronics', prod: 'air-conditioner', icon: 'air-conditioner', color: '#3b82f6', label: 'AC' },
      { cat: 'contracts-services', prod: 'rental-flat', icon: 'rental-flat', color: '#0284c7', label: 'Rental Flat' }
    ];

    const quickPicksHtml = quickPicks.map(q => `
      <a href="#/category/${q.cat}/${q.prod}" class="quick-pick-chip">
        <span class="quick-pick-icon" style="color: ${q.color}">${getIcon(q.icon)}</span>
        <span>${q.label}</span>
      </a>
    `).join('');

    // Life-Event Bundles Carousel
    const bundlesHtml = bundles.map(b => {
      let bChecked = 0, bTotal = 0;
      b.items.forEach(ref => {
        const prog = getProgress(ref.categoryId, ref.productId);
        bChecked += prog.checked;
        bTotal += prog.total;
      });
      const bPct = bTotal > 0 ? Math.round((bChecked / bTotal) * 100) : 0;

      return `
        <button type="button" class="bundle-card" data-bundle-id="${b.id}" style="--bundle-color: ${b.color};">
          <div class="bundle-card-top">
            <span class="bundle-icon">${getIcon(b.icon)}</span>
            <span class="bundle-count-pill">${b.items.length} Lists</span>
          </div>
          <h3 class="bundle-title">${escapeHtml(b.title)}</h3>
          <p class="bundle-sub">${escapeHtml(b.subtitle)}</p>
          <div class="bundle-progress-mini">
            <div class="bundle-track-mini"><div class="bundle-fill-mini" style="width: ${bPct}%; background: ${b.color};"></div></div>
            <span>${bPct}%</span>
          </div>
        </button>
      `;
    }).join('');

    // Desktop Sidebar + Mobile Horizontal Pills
    const sidebarItemsHtml = `
      <button type="button" class="sidebar-cat-btn ${currentHomeCategoryFilter === 'all' ? 'active' : ''}" data-filter="all">
        <span class="sidebar-dot" style="background: var(--color-primary);"></span>
        <span class="sidebar-cat-name">All Checklists</span>
        <span class="sidebar-cat-count">${allProducts.length}</span>
      </button>
      ${categories.map(c => `
        <button type="button" class="sidebar-cat-btn ${currentHomeCategoryFilter === c.id ? 'active' : ''}" data-filter="${c.id}">
          <span class="sidebar-dot" style="background: ${c.color};"></span>
          <span class="sidebar-cat-name">${escapeHtml(c.name)}</span>
          <span class="sidebar-cat-count">${(c.products || []).length}</span>
        </button>
      `).join('')}
    `;

    const filterPillsHtml = `
      <div class="category-pills-scroll mobile-only-pills" role="tablist" aria-label="Filter categories">
        <button type="button" class="category-pill ${currentHomeCategoryFilter === 'all' ? 'active' : ''}" data-filter="all">
          <span>✨ All (${allProducts.length})</span>
        </button>
        ${categories.map(c => `
          <button type="button" class="category-pill ${currentHomeCategoryFilter === c.id ? 'active' : ''}" data-filter="${c.id}" style="--cat-color: ${c.color}">
            <span class="pill-icon">${getIcon(c.icon || c.id)}</span>
            <span>${escapeHtml(c.name)}</span>
          </button>
        `).join('')}
      </div>
    `;

    // Shelves by Category when "All" is selected, OR Grid when a category is selected
    let catalogContentHtml = '';
    if (currentHomeCategoryFilter === 'all') {
      catalogContentHtml = categories.map(cat => {
        const prods = (cat.products || []).map(p => ({
          ...p,
          categoryId: cat.id,
          categoryName: cat.name,
          categoryColor: cat.color
        }));
        return `
          <div class="category-shelf-block">
            <div class="shelf-header">
              <div class="shelf-title-group">
                <span class="shelf-icon-pill" style="background: ${cat.color}18; color: ${cat.color};">${getIcon(cat.icon || cat.id)}</span>
                <h3>${escapeHtml(cat.name)}</h3>
                <span class="shelf-count-badge">${prods.length}</span>
              </div>
              <button type="button" class="shelf-see-all-btn" data-filter="${cat.id}">View all &rarr;</button>
            </div>
            <div class="shelf-products-row">
              ${prods.map(buildProductCardHtml).join('')}
            </div>
          </div>
        `;
      }).join('');
    } else {
      const cat = getCategory(currentHomeCategoryFilter);
      const filtered = allProducts.filter(p => p.categoryId === currentHomeCategoryFilter);
      catalogContentHtml = `
        <div class="filtered-cat-banner" style="--cat-color: ${cat ? cat.color : '#10b981'}">
          <div>
            <h3>${cat ? escapeHtml(cat.name) : ''}</h3>
            <p>${cat ? escapeHtml(cat.description) : ''}</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-filter="all">Show All Categories</button>
        </div>
        <div class="interactive-grid compact-2col-grid">
          ${filtered.map(buildProductCardHtml).join('')}
        </div>
      `;
    }

    const html = `
      <!-- Light & Vibrant Compact Welcome Strip -->
      <section class="light-welcome-strip">
        <div class="welcome-inner">
          <div class="welcome-top-row">
            <span class="welcome-pill">🛡️ ${t('heroTag')}</span>
            <span class="welcome-stats-inline">${allProducts.length} Guides &bull; ${totalCheckpoints}+ Points &bull; Offline Ready</span>
          </div>
          <h1 class="welcome-heading">${t('heroTitle')}</h1>
          <p class="welcome-sub">${t('heroSub')}</p>
          <div class="quick-picks-row" aria-label="Popular checklists">
            <span class="quick-picks-label">Popular:</span>
            ${quickPicksHtml}
          </div>
        </div>
      </section>

      <section class="app-body-container">
        <!-- Life-Event Bundles -->
        <div class="bundles-section">
          <div class="category-filter-header">
            <div>
              <h2 class="section-title">${t('bundlesTitle')}</h2>
              <p class="bundle-section-sub">${t('bundlesSub')}</p>
            </div>
          </div>
          <div class="bundles-scroll-row">
            ${bundlesHtml}
          </div>
        </div>

        <!-- Split Workspace: Desktop Category Rail + Product Shelves/Grid -->
        <div class="discover-split-layout">
          <aside class="desktop-cat-sidebar" aria-label="Category quick filter">
            <div class="sidebar-sticky-box">
              <h3 class="sidebar-heading">${t('selectTitle')}</h3>
              <div class="sidebar-cat-list">
                ${sidebarItemsHtml}
              </div>
            </div>
          </aside>

          <div class="discover-main-col">
            <div class="mobile-filter-wrap">
              <div class="category-filter-header">
                <h2 class="section-title">${t('selectTitle')}</h2>
              </div>
              ${filterPillsHtml}
            </div>

            ${catalogContentHtml}

            <!-- Quick Help Card -->
            <div class="app-promo-card">
              <div class="promo-icon">🛡️</div>
              <div class="promo-text">
                <h4>${t('promoTitle')}</h4>
                <p>${t('promoDesc')}</p>
              </div>
              <a href="#/bill-shield" class="btn btn-primary btn-sm">${t('promoBtn')}</a>
            </div>
          </div>
        </div>
      </section>
    `;

    setView(html, preserveScroll);
  }

  function renderCategories() {
    setActiveNav('categories');
    setPageMeta('Categories — TickTickDone', 'Explore 9 product and service categories for pre-purchase quality scrutiny.');
    const categories = getCategories();

    const categoriesHtml = categories.map(cat => {
      const products = cat.products || [];
      return `
        <article class="category-hero-card" data-category-id="${cat.id}" tabindex="0" role="button">
          <div class="cat-card-img-wrap">
            <img src="${cat.image}" alt="${escapeHtml(cat.name)}" class="cat-card-img" loading="lazy">
            <div class="cat-img-overlay" style="background: linear-gradient(135deg, ${cat.color}D4 0%, rgba(15,23,42,0.75) 100%);"></div>
          </div>
          <div class="cat-card-content">
            <div class="cat-icon-large">${getIcon(cat.icon || cat.id)}</div>
            <div class="cat-info">
              <h3 class="cat-name">${escapeHtml(cat.name)}</h3>
              <p class="cat-desc">${escapeHtml(cat.description || '')}</p>
              <div class="cat-footer-row">
                <span class="cat-badge-pill">${products.length} Checklists</span>
                <span class="cat-explore-link">Explore &rarr;</span>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    const html = `
      <section class="app-body-container" style="padding-top: 1.5rem;">
        <div class="view-header-bar">
          <div>
            <h1 class="view-title">All Categories</h1>
            <p class="view-subtitle">Select an industry to explore quality verification checklists</p>
          </div>
        </div>

        <div class="categories-vibrant-list">
          ${categoriesHtml}
        </div>
      </section>
    `;

    setView(html);
  }

  function renderCategory(categoryId) {
    const category = getCategory(categoryId);
    if (!category) {
      renderHome();
      return;
    }
    setActiveNav('categories');
    setPageMeta(`${category.name} Checklists — TickTickDone`, category.description);

    const prods = (category.products || []).map(p => ({
      ...p,
      categoryId: category.id,
      categoryName: category.name,
      categoryColor: category.color
    }));

    const html = `
      <section class="app-body-container" style="padding-top: 1.25rem;">
        <div class="category-detail-header" style="--header-accent: ${category.color}">
          <a href="#/categories" class="back-link">&larr; Back to Categories</a>
          <div class="cat-detail-hero">
            <div class="cat-hero-text">
              <span class="cat-tag-pill">${getIcon(category.icon || category.id)} Quality Category</span>
              <h1>${escapeHtml(category.name)}</h1>
              <p>${escapeHtml(category.description || '')}</p>
            </div>
          </div>
        </div>

        <div class="interactive-grid compact-2col-grid">
          ${prods.map(buildProductCardHtml).join('')}
        </div>
      </section>
    `;

    setView(html);
  }

  let currentChecklistFilter = 'all';
  let isVerifiedDrawerOpen = false;
  let expandAllTips = false;

  function buildChecklistRowHtml(item, categoryId, productId, isChecked, compactVerified = false) {
    const priority = (item.priority || 'medium').toLowerCase();
    const priorityClass = `badge-${priority}`;
    const showExpandable = Boolean(item.proTip || priority === 'high');

    if (compactVerified) {
      return `
        <div class="checklist-row is-checked is-compact-verified" data-category-id="${categoryId}" data-product-id="${productId}" data-item-id="${item.id}">
          <button type="button" class="checklist-check-btn checked" aria-label="Uncheck ${escapeHtml(item.title)}">
            <span class="check-box-icon">${getIcon('check')}</span>
          </button>
          <div class="checklist-row-content">
            <div class="checklist-row-header">
              <h4 class="checklist-item-title">${escapeHtml(item.title)}</h4>
              ${item.isCustom ? `<button type="button" class="custom-item-del-btn no-print" data-custom-del-id="${item.id}" aria-label="Delete custom item">${getIcon('trash')}</button>` : ''}
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="checklist-row ${isChecked ? 'is-checked' : ''}" data-category-id="${categoryId}" data-product-id="${productId}" data-item-id="${item.id}">
        <button type="button" class="checklist-check-btn ${isChecked ? 'checked' : ''}" aria-label="Toggle ${escapeHtml(item.title)}">
          <span class="check-box-icon">${isChecked ? getIcon('check') : ''}</span>
        </button>
        
        <div class="checklist-row-content">
          <div class="checklist-row-header">
            <h4 class="checklist-item-title">${escapeHtml(item.title)}</h4>
            <div class="row-header-badges">
              ${item.isCustom ? `<span class="priority-pill badge-custom">CUSTOM</span>` : `<span class="priority-pill ${priorityClass}">${priority === 'high' ? 'CRITICAL' : priority.toUpperCase()}</span>`}
              ${item.isCustom ? `<button type="button" class="custom-item-del-btn no-print" data-custom-del-id="${item.id}" aria-label="Delete custom item">${getIcon('trash')}</button>` : ''}
            </div>
          </div>
          
          <p class="checklist-item-desc">${escapeHtml(item.description || '')}</p>

          ${showExpandable ? `
            <div class="row-tip-accordion ${expandAllTips ? 'is-open' : ''}">
              <button type="button" class="row-tip-toggle no-print" aria-expanded="${expandAllTips ? 'true' : 'false'}">
                <span class="tip-toggle-left">${getIcon('lightbulb')} ${t('tipToggleLabel')}</span>
                <span class="tip-toggle-chevron">${getIcon('chevron-down')}</span>
              </button>
              <div class="row-tip-body">
                ${priority === 'high' ? `
                  <div class="ask-salesperson-chip">
                    <span class="ask-label">${getIcon('mic')} ${t('askSalespersonLabel')}</span>
                    <span class="ask-quote">${escapeHtml(getAskSalespersonPrompt(item))}</span>
                  </div>
                ` : ''}
                ${item.proTip ? `
                  <div class="checklist-protip-box">
                    <span class="protip-badge">Insider Detail:</span>
                    <p class="protip-text">${escapeHtml(item.proTip)}</p>
                  </div>
                ` : ''}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  function renderChecklist(categoryId, productId, preserveScroll = false) {
    const { category, product } = getProduct(categoryId, productId);
    if (!category || !product) {
      renderHome();
      return;
    }

    setActiveNav('categories');
    setPageMeta(`${product.name} Inspection Checklist — TickTickDone`, product.description);

    const checklist = getMergedChecklist(categoryId, product);
    const checkedSet = getCheckedItems(categoryId, productId);
    const { checked, total, percentage, highRemaining } = getProgress(categoryId, productId);
    const quotes = getQuotes(categoryId, productId);

    const isComplete = total > 0 && checked === total;

    // Compact Risk Pill for Unified Sticky Bar
    let riskChipHtml = '';
    if (isComplete) {
      riskChipHtml = `<span class="unified-risk-pill certified">🛡️ Safe</span>`;
    } else if (highRemaining === 0) {
      riskChipHtml = `<span class="unified-risk-pill low-risk">✅ Critical Done</span>`;
    } else {
      riskChipHtml = `<span class="unified-risk-pill high-risk">⚠️ ${highRemaining} Critical</span>`;
    }

    // Group items cleanly based on filter
    let itemsSectionHtml = '';
    if (currentChecklistFilter === 'all') {
      const pendingItems = checklist.filter(i => !checkedSet.has(i.id));
      const verifiedItems = checklist.filter(i => checkedSet.has(i.id));

      const criticalPending = pendingItems.filter(i => (i.priority || '').toLowerCase() === 'high');
      const standardPending = pendingItems.filter(i => (i.priority || '').toLowerCase() !== 'high');

      itemsSectionHtml += `
        ${criticalPending.length > 0 ? `
          <div class="stage-group">
            <div class="stage-group-label critical-label">🔴 Must-Verify Critical (${criticalPending.length})</div>
            <div class="checklist-items-stack">
              ${criticalPending.map(i => buildChecklistRowHtml(i, categoryId, productId, false, false)).join('')}
            </div>
          </div>
        ` : ''}

        ${standardPending.length > 0 ? `
          <div class="stage-group">
            <div class="stage-group-label standard-label">🟡 Quality, Finish & Paperwork (${standardPending.length})</div>
            <div class="checklist-items-stack">
              ${standardPending.map(i => buildChecklistRowHtml(i, categoryId, productId, false, false)).join('')}
            </div>
          </div>
        ` : ''}

        ${pendingItems.length === 0 ? `
          <div class="all-done-banner">
            <span>🎉</span>
            <div>
              <strong>All ${total} inspection checkpoints verified!</strong>
              <p>Tap "Get Invoice Clauses" below to lock these specs into the seller's bill.</p>
            </div>
          </div>
        ` : ''}

        ${verifiedItems.length > 0 ? `
          <div class="verified-drawer ${isVerifiedDrawerOpen ? 'is-open' : ''}">
            <button type="button" class="verified-drawer-header no-print" id="btn-toggle-verified-drawer" aria-expanded="${isVerifiedDrawerOpen ? 'true' : 'false'}">
              <span>✅ Verified Completed (${verifiedItems.length})</span>
              <span class="verified-drawer-hint">${isVerifiedDrawerOpen ? 'Hide ▴' : 'Tap to review / undo ▾'}</span>
            </button>
            <div class="verified-drawer-body">
              <div class="checklist-items-stack">
                ${verifiedItems.map(i => buildChecklistRowHtml(i, categoryId, productId, true, true)).join('')}
              </div>
            </div>
          </div>
        ` : ''}
      `;
    } else {
      let filtered = checklist;
      if (currentChecklistFilter === 'high') {
        filtered = checklist.filter(i => (i.priority || '').toLowerCase() === 'high');
      } else if (currentChecklistFilter === 'pending') {
        filtered = checklist.filter(i => !checkedSet.has(i.id));
      } else if (currentChecklistFilter === 'checked') {
        filtered = checklist.filter(i => checkedSet.has(i.id));
      }

      itemsSectionHtml = `
        <div class="checklist-items-stack">
          ${filtered.length > 0
            ? filtered.map(i => buildChecklistRowHtml(i, categoryId, productId, checkedSet.has(i.id), false)).join('')
            : '<div class="empty-state-card"><p>No checkpoints in this filter.</p></div>'}
        </div>
      `;
    }

    // Quotes Comparison Widget
    const minQuotePrice = quotes.length > 0 ? Math.min(...quotes.filter(q => q.price > 0).map(q => q.price)) : 0;
    const quotesListHtml = quotes.map(q => `
      <div class="quote-saved-item ${q.price > 0 && q.price === minQuotePrice && quotes.length > 1 ? 'best-price' : ''}">
        <div class="quote-saved-main">
          <strong>${escapeHtml(q.shop)}</strong>
          ${q.price > 0 ? `<span class="quote-price-tag">₹${q.price.toLocaleString('en-IN')}</span>` : ''}
          ${q.price > 0 && q.price === minQuotePrice && quotes.length > 1 ? `<span class="quote-best-badge">Lowest</span>` : ''}
        </div>
        ${q.note ? `<p class="quote-saved-note">${escapeHtml(q.note)}</p>` : ''}
        <div class="quote-saved-meta">
          <span>Saved ${escapeHtml(q.date)}</span>
          <button type="button" class="quote-del-btn" data-quote-id="${q.id}" aria-label="Delete quote">${getIcon('trash')}</button>
        </div>
      </div>
    `).join('');

    const html = `
      <section class="checklist-app-view">
        <!-- Print-Only Branded Scorecard Header -->
        <div class="print-scorecard-header">
          <div class="print-brand-row">
            <strong>TICKTICKDONE — OFFICIAL PRE-PURCHASE SCORECARD</strong>
            <span>Date: ${new Date().toLocaleDateString('en-IN')}</span>
          </div>
          <h2>${escapeHtml(product.name)} (${escapeHtml(category.name)})</h2>
          <p>Verification Progress: <strong>${checked} of ${total} Checked (${percentage}%)</strong> &bull; Critical Points Remaining: <strong>${highRemaining}</strong></p>
          <p class="print-url">Verified via https://ticktickdone.zerfinity.com/?check=${categoryId}/${productId}</p>
        </div>

        <!-- Single Unified Sticky Inspection Bar (~58px total) -->
        <div class="unified-inspection-bar no-print">
          <div class="unified-bar-inner">
            <div class="unified-left">
              <a href="#/" class="subbar-back-btn" aria-label="Back to Discover">&larr;</a>
              <div class="unified-title-wrap">
                <span class="unified-title">${escapeHtml(product.name)}</span>
                <div class="unified-sub-metrics">
                  <span id="progress-checked-label">${checked}/${total} verified</span>
                  <span id="progress-risk-wrap">${riskChipHtml}</span>
                </div>
              </div>
            </div>
            <div class="unified-right">
              <div class="ring-wrap" id="unified-ring-wrap" title="${percentage}% complete">
                ${renderProgressRingSvg(percentage, isComplete ? '#10b981' : category.color)}
                <span class="ring-pct-text">${percentage}%</span>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="btn-open-bill-shield">
                ${getIcon('shield')} <span class="hide-xs">${t('billClausesBtn')}</span>
              </button>
            </div>
          </div>
          <div class="unified-thin-bar-track">
            <div class="unified-thin-bar-fill" id="checklist-progress-fill" style="width: ${percentage}%; background: ${category.color};"></div>
          </div>
        </div>

        <div class="checklist-canvas">
          <!-- Compact Product Header Card -->
          <div class="checklist-product-hero compact-hero">
            <div class="checklist-hero-img-wrap" style="background: linear-gradient(135deg, ${category.color}22 0%, #e2e8f0 100%);">
              <img src="${product.image}" alt="${escapeHtml(product.name)}" class="checklist-hero-img" loading="lazy" onerror="this.style.opacity='0'">
              <div class="checklist-hero-scrim"></div>
              <span class="checklist-cat-pill" style="background-color: ${category.color}">${escapeHtml(category.name)}</span>
            </div>
            <div class="checklist-hero-details">
              <h1>${escapeHtml(product.name)}</h1>
              <p>${escapeHtml(product.description || '')}</p>
              ${product.tips ? `<div class="master-tip-callout"><strong>💡 Master Rule:</strong> ${escapeHtml(product.tips)}</div>` : ''}
            </div>
          </div>

          <!-- Interactive Calculator (if applicable) -->
          ${renderCalculatorWidget(productId)}

          <!-- Filter Bar + Expand Tips Toggle -->
          <div class="checklist-controls-row no-print">
            <div class="checklist-filter-bar">
              <button type="button" class="check-filter-pill ${currentChecklistFilter === 'all' ? 'active' : ''}" data-filter="all">
                All (${checklist.length})
              </button>
              <button type="button" class="check-filter-pill ${currentChecklistFilter === 'high' ? 'active' : ''}" data-filter="high">
                🔥 Critical (${checklist.filter(i => (i.priority || '').toLowerCase() === 'high').length})
              </button>
              <button type="button" class="check-filter-pill ${currentChecklistFilter === 'pending' ? 'active' : ''}" data-filter="pending">
                ⏳ Left (${checklist.length - checked})
              </button>
              <button type="button" class="check-filter-pill ${currentChecklistFilter === 'checked' ? 'active' : ''}" data-filter="checked">
                ✅ Done (${checked})
              </button>
            </div>
            <button type="button" class="expand-all-tips-btn" id="btn-expand-all-tips">
              ${expandAllTips ? 'Hide all tips ▴' : 'Expand all tips ▾'}
            </button>
          </div>

          <!-- Grouped Checklist Items -->
          <div id="checklist-items-container">
            ${itemsSectionHtml}
          </div>

          <!-- Add Custom Checkpoint -->
          <form class="custom-check-form no-print" id="custom-check-form" data-category-id="${categoryId}" data-product-id="${productId}">
            <span class="custom-plus-icon">${getIcon('plus')}</span>
            <input type="text" id="custom-check-input" placeholder="Add your own check or shop note (e.g., 'Confirm delivery before Diwali')..." required maxlength="120">
            <button type="submit" class="btn btn-secondary btn-sm">Add Point</button>
          </form>

          <!-- Showroom Shop Quotes & Price Comparison -->
          <section class="quotes-section" id="quotes-section" data-category-id="${categoryId}" data-product-id="${productId}">
            <div class="quotes-header">
              <h3>🏪 ${t('quotesTitle')}</h3>
              <p>${t('quotesSub')}</p>
            </div>
            <form class="quotes-form no-print" id="quote-add-form">
              <input type="text" id="quote-shop-input" placeholder="Shop / Dealer Name" required>
              <input type="number" id="quote-price-input" placeholder="Price (₹)" min="0" required>
              <input type="text" id="quote-note-input" placeholder="Notes (warranty, model, promised specs)">
              <button type="submit" class="btn btn-primary btn-sm">${t('addQuoteBtn')}</button>
            </form>
            <div class="quotes-list" id="quotes-list">
              ${quotesListHtml || '<p class="quotes-empty">No showroom quotes logged yet. Add one above to compare offers!</p>'}
            </div>
          </section>

          <!-- Actions Dock -->
          <div class="checklist-actions-dock no-print">
            <button type="button" class="btn btn-primary" id="btn-bill-clauses-action">
              ${getIcon('shield')} ${t('getInvoiceClauses')}
            </button>
            <button type="button" class="btn btn-secondary" id="btn-print-scorecard">
              ${getIcon('printer')} ${t('printReportBtn')}
            </button>
            <button type="button" class="btn btn-secondary" id="btn-share-checklist">
              ${getIcon('share')} Share
            </button>
            <button type="button" class="btn btn-ghost" id="btn-reset-checklist">
              ${getIcon('reset')} Reset
            </button>
          </div>
        </div>
      </section>
    `;

    setView(html, preserveScroll);
  }

  function renderActiveChecks() {
    setActiveNav('active');
    setPageMeta('My Active Checks — TickTickDone', 'Resume your in-progress showroom purchase evaluations.');
    const active = getActiveChecklists();

    const activeListHtml = active.map(item => `
      <article class="active-check-card" data-category-id="${item.categoryId}" data-product-id="${item.productId}">
        <img src="${item.productImage}" alt="${escapeHtml(item.productName)}" class="active-card-thumb">
        <div class="active-card-info">
          <span class="active-cat-tag" style="color: ${item.categoryColor}">${escapeHtml(item.categoryName)}</span>
          <h3 class="active-card-title">${escapeHtml(item.productName)}</h3>
          <div class="active-progress-row">
            <div class="active-track">
              <div class="active-fill" style="width: ${item.percentage}%; background-color: ${item.categoryColor};"></div>
            </div>
            <span class="active-pct">${item.checked}/${item.total} (${item.percentage}%)</span>
          </div>
          ${item.highRemaining > 0 ? `<span class="active-risk-text">⚠️ ${item.highRemaining} critical checks left</span>` : `<span class="active-safe-text">🛡️ Critical checks verified</span>`}
        </div>
        <button type="button" class="btn btn-primary btn-sm active-resume-btn">Continue &rarr;</button>
      </article>
    `).join('');

    const html = `
      <section class="app-body-container" style="padding-top: 1.5rem;">
        <div class="view-header-bar">
          <div>
            <h1 class="view-title">My In-Progress Checks</h1>
            <p class="view-subtitle">Products you're actively evaluating before making a purchase</p>
          </div>
        </div>

        ${active.length > 0 ? `
          <div class="active-cards-stack">
            ${activeListHtml}
          </div>
        ` : `
          <div class="empty-active-card">
            <span class="empty-icon empty-icon-svg" aria-hidden="true">${getIcon('clipboard')}</span>
            <h3>No checks started yet</h3>
            <p>Select any item from Furniture, Cars, Electronics, Property or Contracts to start evaluating quality points in the showroom!</p>
            <a href="#/" class="btn btn-primary" style="margin-top: 1rem;">Explore Checklists</a>
          </div>
        `}
      </section>
    `;

    setView(html);
  }

  function renderBillShield() {
    setActiveNav('shield');
    setPageMeta('Bill Shield — Salesperson Protection Clauses — TickTickDone', 'Generate legally sound invoice clauses before paying showroom salespeople.');

    const products = getAllProducts();
    const productOptionsHtml = products.map(p => `
      <option value="${p.categoryId}/${p.id}">${escapeHtml(p.name)} (${escapeHtml(p.categoryName)})</option>
    `).join('');

    const html = `
      <section class="app-body-container" style="padding-top: 1.5rem;">
        <div class="bill-shield-hero">
          <span class="shield-badge-large">🛡️ Bill Shield</span>
          <h1 class="view-title">How to Never Get Cheated in India</h1>
          <p class="view-subtitle">Why 80% of buyers regret purchases: they trust verbal salesperson claims without checking the paperwork.</p>
        </div>

        <div class="rules-grid">
          <div class="rule-card">
            <div class="rule-num">1</div>
            <h4>Verbal Promises Have Zero Legal Value</h4>
            <p>If a salesperson says "It's 100% teak wood" or "Foam won't sag for 10 years", ask them: <em>"Please write that specification right here on this estimate."</em> Watch how fast their tone changes.</p>
          </div>

          <div class="rule-card">
            <div class="rule-num">2</div>
            <h4>Store Warranty vs Brand Warranty</h4>
            <p>Stores often sell grey-market appliances or imported TVs with "store warranty". Always insist on the official manufacturer warranty card and verify the serial number on the tax invoice.</p>
          </div>

          <div class="rule-card">
            <div class="rule-num">3</div>
            <h4>New Car PDI Before RTO Registration</h4>
            <p>Never let the dealer register the vehicle with the RTO or disburse your bank loan until you personally conduct a Pre-Delivery Inspection (PDI) in daylight with our 15-point checklist.</p>
          </div>

          <div class="rule-card">
            <div class="rule-num">4</div>
            <h4>Gold BIS Hallmark Verification</h4>
            <p>Every genuine gold jewel in India must carry a 6-digit alphanumeric HUID code. Enter that code into the official government <strong>BIS Care App</strong> right in front of the jeweler.</p>
          </div>
        </div>

        <div class="bill-generator-tool">
          <h3>⚡ Instant Invoice Clause Generator</h3>
          <p>Pick what you are buying right now to generate the exact clauses to send to the seller:</p>
          
          <div class="generator-controls">
            <select id="bill-product-select" class="app-select">
              ${productOptionsHtml}
            </select>
            <button type="button" class="btn btn-primary" id="btn-generate-selected-bill">
              Generate Clauses
            </button>
          </div>
        </div>
      </section>
    `;

    setView(html);
  }

  function setActiveNav(tab) {
    document.querySelectorAll('.bottom-nav-bar .nav-tab').forEach(el => {
      el.classList.toggle('active', el.dataset.tab === tab);
    });
  }

  /* ==========================================================================
     10. SEARCH FUNCTIONALITY
     ========================================================================== */
  function setupSearch() {
    const input = document.getElementById('search-input');
    const results = document.getElementById('search-results');
    if (!input || !results) return;

    let timeout;
    input.addEventListener('input', () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        const query = (input.value || '').trim().toLowerCase();
        if (!query) {
          results.hidden = true;
          results.innerHTML = '';
          return;
        }

        const allProducts = getAllProducts();
        const matches = allProducts.filter(p => {
          return p.name.toLowerCase().includes(query) ||
            p.categoryName.toLowerCase().includes(query) ||
            (p.checklist || []).some(item => item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query));
        }).slice(0, 8);

        if (matches.length === 0) {
          results.innerHTML = `
            <div class="search-empty-item">
              <span>No checklists found for "${escapeHtml(query)}"</span>
            </div>
          `;
        } else {
          results.innerHTML = matches.map(p => `
            <div class="search-result-row" data-category-id="${p.categoryId}" data-product-id="${p.id}">
              <span class="search-result-icon" style="color: ${p.categoryColor}">${getIcon(p.icon || p.id)}</span>
              <div class="search-result-text">
                <span class="search-result-title">${escapeHtml(p.name)}</span>
                <span class="search-result-cat">${escapeHtml(p.categoryName)} &bull; ${(p.checklist || []).length} checks</span>
              </div>
            </div>
          `).join('');
        }
        results.hidden = false;
      }, 150);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-container')) {
        results.hidden = true;
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== input && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        input.focus();
      } else if (e.key === 'Escape') {
        results.hidden = true;
        closeBillShieldModal();
        closeBundleModal();
        input.blur();
      }
    });
  }

  /* ==========================================================================
     11. EVENT DELEGATION & LIVE INTERACTIONS
     ========================================================================== */
  function setupEventDelegation() {
    const main = document.getElementById('main-content');
    if (!main) return;

    main.addEventListener('input', (e) => {
      if (e.target.closest('#calc-widget')) {
        updateCalculatorResults();
      }
    });
    main.addEventListener('change', (e) => {
      if (e.target.closest('#calc-widget')) {
        updateCalculatorResults();
      }
    });

    // Submit Forms: Custom Check & Shop Quotes
    main.addEventListener('submit', (e) => {
      const customForm = e.target.closest('#custom-check-form');
      if (customForm) {
        e.preventDefault();
        const catId = customForm.dataset.categoryId;
        const prodId = customForm.dataset.productId;
        const inp = document.getElementById('custom-check-input');
        const val = inp?.value?.trim();
        if (val) {
          addCustomItem(catId, prodId, val);
          playPopSound();
          renderChecklist(catId, prodId, true);
          showToast('➕ Custom checkpoint added!');
        }
        return;
      }

      const quoteForm = e.target.closest('#quote-add-form');
      if (quoteForm) {
        e.preventDefault();
        const section = document.getElementById('quotes-section');
        if (!section) return;
        const catId = section.dataset.categoryId;
        const prodId = section.dataset.productId;
        const shop = document.getElementById('quote-shop-input')?.value?.trim();
        const price = document.getElementById('quote-price-input')?.value;
        const note = document.getElementById('quote-note-input')?.value?.trim();
        if (shop) {
          saveQuote(catId, prodId, { shop, price, note });
          playPopSound();
          renderChecklist(catId, prodId, true);
          showToast('🏪 Quote saved offline for comparison!');
        }
      }
    });

    main.addEventListener('click', (e) => {
      // Delete Custom Item
      const customDel = e.target.closest('.custom-item-del-btn');
      if (customDel) {
        e.stopPropagation();
        const row = customDel.closest('.checklist-row');
        if (row) {
          deleteCustomItem(row.dataset.categoryId, row.dataset.productId, customDel.dataset.customDelId);
          renderChecklist(row.dataset.categoryId, row.dataset.productId, true);
          showToast('Custom point removed.');
        }
        return;
      }

      // Toggle Inline Tip & Script Accordion
      const tipToggle = e.target.closest('.row-tip-toggle');
      if (tipToggle) {
        e.stopPropagation();
        const accordion = tipToggle.closest('.row-tip-accordion');
        if (accordion) {
          const isOpen = accordion.classList.toggle('is-open');
          tipToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
        return;
      }

      // Toggle Expand All Tips
      if (e.target.closest('#btn-expand-all-tips')) {
        expandAllTips = !expandAllTips;
        const hash = window.location.hash.replace(/^#\/?/, '').split('/');
        if (hash[1] && hash[2]) {
          renderChecklist(hash[1], hash[2], true);
        }
        return;
      }

      // Toggle Verified Drawer
      if (e.target.closest('#btn-toggle-verified-drawer')) {
        isVerifiedDrawerOpen = !isVerifiedDrawerOpen;
        const drawer = document.querySelector('.verified-drawer');
        const btn = document.getElementById('btn-toggle-verified-drawer');
        if (drawer) drawer.classList.toggle('is-open', isVerifiedDrawerOpen);
        if (btn) {
          btn.setAttribute('aria-expanded', isVerifiedDrawerOpen ? 'true' : 'false');
          const hint = btn.querySelector('.verified-drawer-hint');
          if (hint) hint.textContent = isVerifiedDrawerOpen ? 'Hide ▴' : 'Tap to review / undo ▾';
        }
        return;
      }

      // Delete Quote
      const delBtn = e.target.closest('.quote-del-btn');
      if (delBtn) {
        const section = document.getElementById('quotes-section');
        if (section) {
          deleteQuote(section.dataset.categoryId, section.dataset.productId, delBtn.dataset.quoteId);
          renderChecklist(section.dataset.categoryId, section.dataset.productId, true);
          showToast('Quote removed.');
        }
        return;
      }

      // Bundle Card Click
      const bundleCard = e.target.closest('.bundle-card');
      if (bundleCard) {
        openBundleModal(bundleCard.dataset.bundleId);
        return;
      }

      // Category Filter (Pills, Desktop Sidebar, Shelf "View all", or "Show All Categories")
      const filterEl = e.target.closest('[data-filter]');
      if (filterEl && !filterEl.classList.contains('check-filter-pill')) {
        currentHomeCategoryFilter = filterEl.dataset.filter;
        renderHome(false);
        return;
      }

      // Interactive Product Card Click
      const card = e.target.closest('.interactive-product-card');
      if (card) {
        const catId = card.dataset.categoryId;
        const prodId = card.dataset.productId;
        if (catId && prodId) {
          currentChecklistFilter = 'all';
          window.location.hash = `#/category/${catId}/${prodId}`;
        }
        return;
      }

      // Category Hero Card in /categories
      const catCard = e.target.closest('.category-hero-card');
      if (catCard) {
        const catId = catCard.dataset.categoryId;
        if (catId) {
          window.location.hash = `#/category/${catId}`;
        }
        return;
      }

      // Checklist Item Toggle (Checkbox or row body, excluding accordions/buttons)
      const checkBtn = e.target.closest('.checklist-check-btn') || e.target.closest('.checklist-row');
      if (checkBtn) {
        const row = checkBtn.closest('.checklist-row');
        if (row) {
          const catId = row.dataset.categoryId;
          const prodId = row.dataset.productId;
          const itemId = row.dataset.itemId;
          if (catId && prodId && itemId) {
            const isChecked = toggleItem(catId, prodId, itemId);
            const { checked, total } = getProgress(catId, prodId);
            renderChecklist(catId, prodId, true);

            if (total > 0 && checked === total) {
              launchConfetti();
              showToast('🎉 All checkpoints verified! Ready to buy with confidence!');
            } else if (isChecked) {
              showToast('✅ Moved to Verified (' + checked + '/' + total + ')', 1400);
            }
          }
        }
        return;
      }

      // Checklist Filter Tabs
      const checkFilter = e.target.closest('.check-filter-pill');
      if (checkFilter) {
        currentChecklistFilter = checkFilter.dataset.filter;
        const hash = window.location.hash.replace(/^#\/?/, '').split('/');
        if (hash[1] && hash[2]) {
          renderChecklist(hash[1], hash[2], true);
        }
        return;
      }

      // Bill Shield Modal Triggers
      if (e.target.closest('#btn-open-bill-shield') || e.target.closest('#btn-bill-clauses-action')) {
        const hash = window.location.hash.replace(/^#\/?/, '').split('/');
        if (hash[1] && hash[2]) {
          openBillShieldModal(hash[1], hash[2]);
        }
        return;
      }

      // Print / Save PDF Scorecard
      if (e.target.closest('#btn-print-scorecard')) {
        window.print();
        return;
      }

      // Reset Checklist
      if (e.target.closest('#btn-reset-checklist')) {
        const hash = window.location.hash.replace(/^#\/?/, '').split('/');
        if (hash[1] && hash[2]) {
          if (confirm('Reset all verified checkpoints for this product?')) {
            resetChecklist(hash[1], hash[2]);
            renderChecklist(hash[1], hash[2], true);
            showToast('Checklist reset.');
          }
        }
        return;
      }

      // Share Checklist
      if (e.target.closest('#btn-share-checklist')) {
        const hash = window.location.hash.replace(/^#\/?/, '').split('/');
        if (hash[1] && hash[2]) {
          const { product } = getProduct(hash[1], hash[2]);
          const { checked, total, percentage } = getProgress(hash[1], hash[2]);
          const shareUrl = `https://ticktickdone.zerfinity.com/?check=${hash[1]}/${hash[2]}`;
          const text = `✅ TickTickDone Inspection for ${product ? product.name : 'Product'}: ${checked}/${total} verified (${percentage}% ready). Inspect quality before buying: ${shareUrl}`;
          if (navigator.share) {
            navigator.share({ title: `${product ? product.name : 'TickTickDone'} Checklist`, text, url: shareUrl }).catch(() => {});
          } else {
            navigator.clipboard.writeText(text).then(() => showToast('📋 Shareable checklist link copied!')).catch(() => {});
          }
        }
        return;
      }

      // Active Check Item Resume
      const activeCard = e.target.closest('.active-check-card');
      if (activeCard) {
        const catId = activeCard.dataset.categoryId;
        const prodId = activeCard.dataset.productId;
        if (catId && prodId) {
          window.location.hash = `#/category/${catId}/${prodId}`;
        }
        return;
      }

      // Bill Generator Tool in /bill-shield
      if (e.target.closest('#btn-generate-selected-bill')) {
        const sel = document.getElementById('bill-product-select');
        if (sel && sel.value) {
          const [cId, pId] = sel.value.split('/');
          openBillShieldModal(cId, pId);
        }
        return;
      }
    });

    // Global clicks: Modals, Search Results, Language Toggle
    document.addEventListener('click', (e) => {
      if (e.target.closest('#btn-lang-toggle')) {
        toggleLang();
        return;
      }
      if (e.target.closest('#btn-copy-bill-clauses')) {
        if (window._currentBillClauses) {
          navigator.clipboard.writeText(window._currentBillClauses).then(() => {
            showToast('📋 Bill clauses copied to clipboard!');
          }).catch(() => {});
        }
      }
      if (e.target.closest('#btn-close-bill-modal') || e.target.closest('#bill-modal-backdrop')) {
        closeBillShieldModal();
      }
      if (e.target.closest('#btn-close-bundle-modal') || e.target.closest('#bundle-modal-backdrop') || e.target.closest('[data-bundle-jump]')) {
        closeBundleModal();
      }

      const sRow = e.target.closest('.search-result-row');
      if (sRow) {
        const cId = sRow.dataset.categoryId;
        const pId = sRow.dataset.productId;
        const results = document.getElementById('search-results');
        if (results) results.hidden = true;
        const inp = document.getElementById('search-input');
        if (inp) inp.value = '';
        if (cId && pId) {
          window.location.hash = `#/category/${cId}/${pId}`;
        }
      }
    });
  }

  /* ==========================================================================
     12. ROUTER & DEEP LINK SUPPORT
     ========================================================================== */
  function handleRoute() {
    const hash = window.location.hash || '#/';
    const clean = hash.replace(/^#\/?/, '');
    const parts = clean.split('/').filter(Boolean);

    if (parts.length === 0) {
      renderHome();
    } else if (parts[0] === 'categories') {
      renderCategories();
    } else if (parts[0] === 'active') {
      renderActiveChecks();
    } else if (parts[0] === 'bill-shield') {
      renderBillShield();
    } else if (parts[0] === 'category') {
      const catId = parts[1];
      const prodId = parts[2];
      if (prodId) {
        renderChecklist(catId, prodId);
      } else if (catId) {
        renderCategory(catId);
      } else {
        renderHome();
      }
    } else {
      renderHome();
    }
  }

  /* ==========================================================================
     13. PWA SERVICE WORKER & INIT
     ========================================================================== */
  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  function init() {
    try {
      const params = new URLSearchParams(window.location.search);
      const checkParam = params.get('check');
      if (checkParam && checkParam.includes('/') && !window.location.hash) {
        window.location.hash = `#/category/${checkParam}`;
      }
    } catch (e) {}

    setupSearch();
    setupEventDelegation();
    updateGlobalActiveBadge();
    updateLangUI();
    registerServiceWorker();

    window.addEventListener('hashchange', handleRoute);
    handleRoute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
