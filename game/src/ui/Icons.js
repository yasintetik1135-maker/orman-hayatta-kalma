// Clean inline monochrome/accent SVG icons for offline rendering (aria-hidden)
export function getItemIconSvg(id) {
  const wrap = (inner) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  switch (id) {
    case 'plane_axe':
      return wrap('<path d="M5 19L15 9"/><path d="M12 6l6 6-3 3-4-4-2-3 3-2z" fill="#c9362b" stroke="#f0d4cf"/>');
    case 'stone_axe':
      return wrap('<path d="M5 19L15 9"/><path d="M12 5l6 5-3 4-4-3 1-6z" fill="#7c807b"/>');
    case 'modern_axe':
      return wrap('<path d="M5 19L15 9"/><path d="M11 5l8 5-3 5-5-4V5z" fill="#b4bcc4"/>');
    case 'katana':
      return wrap('<path d="M4 20l4-4"/><path d="M7 15l11-11"/><path d="M6 13l5 5"/>');
    case 'spear':
      return wrap('<path d="M4 20L17 7"/><path d="M16 4l4 0 0 4-3-1-1-3z" fill="#8b9089"/>');
    case 'skull_club':
      return wrap('<path d="M5 19l9-9"/><circle cx="16.5" cy="7.5" r="3.5" fill="#dcd3be"/>');
    case 'torch':
      return wrap('<path d="M7 20l7-11"/><path d="M14 9c1-4 5-4 4 0 2 1 1 5-3 4-2-1-2-3-1-4z" fill="#e87e28" stroke="#ffd266"/>');
    case 'bow':
      return wrap('<path d="M7 4c8 2 10 14 0 16"/><path d="M7 4v16"/><path d="M5 12h12"/>');
    case 'molotov':
      return wrap('<path d="M9 11h6v9a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-9z" fill="#3a6b35"/><path d="M10 11V7h4v4"/><path d="M12 3c1.5 1.5 1.5 3.5 0 4-1.5-.5-1.5-2.5 0-4z" fill="#ff9436" stroke="#ffd86e"/>');
    case 'arrow':
      return wrap('<path d="M5 19L19 5"/><path d="M14 5h5v5"/><path d="M4 16l4 4"/>');
    case 'flare':
      return wrap('<rect x="9" y="8" width="6" height="12" rx="1" fill="#c9362b"/><path d="M12 2l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#ff6b52"/>');
    case 'stick':
      return wrap('<path d="M5 19L19 5"/><path d="M12 12l4 1"/>');
    case 'stone':
      return wrap('<path d="M6 15l3-7 7-1 3 7-4 5H9z" fill="#777b76"/>');
    case 'leaf':
      return wrap('<path d="M5 19c0-9 6-14 14-14 0 8-5 14-14 14z" fill="#467a34"/><path d="M5 19l9-9"/>');
    case 'cloth':
      return wrap('<path d="M5 6h14v12l-3-2-3 2-3-2-5 2z" fill="#d4cab4"/>');
    case 'rope':
      return wrap('<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2.5"/><path d="M17 15l3 4"/>');
    case 'bone':
      return wrap('<path d="M7 17L17 7"/><circle cx="6" cy="16" r="1.8" fill="#dfd6c3"/><circle cx="8" cy="18" r="1.8" fill="#dfd6c3"/><circle cx="16" cy="6" r="1.8" fill="#dfd6c3"/><circle cx="18" cy="8" r="1.8" fill="#dfd6c3"/>');
    case 'skull':
      return wrap('<path d="M7 10a5 5 0 1 1 10 0c0 2-1 3-2 4v3H9v-3c-1-1-2-2-2-4z" fill="#dfd6c3"/><circle cx="10" cy="11" r="1" fill="#222"/><circle cx="14" cy="11" r="1" fill="#222"/>');
    case 'feather':
      return wrap('<path d="M19 5c-7 0-12 5-13 13l-1 1 1-1c8-1 13-6 13-13z" fill="#c9c6bd"/>');
    case 'lizard_skin':
      return wrap('<path d="M6 5h12l-2 14H8z" fill="#447c45"/>');
    case 'soda':
      return wrap('<rect x="8" y="4" width="8" height="16" rx="2" fill="#b8342a"/><path d="M8 9h8"/>');
    case 'snack':
      return wrap('<rect x="5" y="7" width="14" height="10" rx="2" fill="#b87c2b"/><path d="M9 7v10M15 7v10"/>');
    case 'meds':
      return wrap('<rect x="5" y="6" width="14" height="12" rx="2" fill="#e6e2d8"/><path d="M12 9v6M9 12h6" stroke="#c9362b" stroke-width="2.4"/>');
    case 'booze':
      return wrap('<path d="M9 4h6v4l3 4v8H6v-8l3-4z" fill="#635334"/>');
    case 'raw_meat':
      return wrap('<ellipse cx="12" cy="12" rx="7" ry="5" fill="#b53b32"/><circle cx="10" cy="12" r="2" fill="#e8ddd0"/>');
    case 'cooked_meat':
      return wrap('<ellipse cx="12" cy="12" rx="7" ry="5" fill="#7c4223"/><circle cx="10" cy="12" r="1.8" fill="#dfd3c0"/>');
    case 'berries':
      return wrap('<circle cx="9" cy="14" r="3" fill="#5d389c"/><circle cx="14" cy="14" r="3" fill="#4f2f85"/><circle cx="12" cy="9" r="3" fill="#6b44b0"/>');
    case 'aloe':
      return wrap('<path d="M12 4l-3 15M12 4l3 15M12 10l-6 9M12 10l6 9" stroke="#459c5b"/>');
    case 'marigold':
      return wrap('<circle cx="12" cy="10" r="4" fill="#eb8a23"/><path d="M12 14v6" stroke="#45853b"/>');
    case 'health_mix':
      return wrap('<path d="M10 4h4v4l4 8a3 3 0 0 1-3 4H9a3 3 0 0 1-3-4l4-8z" fill="#d94136"/>');
    default:
      return wrap('<circle cx="12" cy="12" r="6"/>');
  }
}

export function getBlueprintIconSvg(id) {
  const wrap = (inner) => `<svg viewBox="0 0 40 40" width="38" height="38" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  switch (id) {
    case 'basic_fire':
      return wrap('<path d="M8 31l24-8M8 23l24 8"/><path d="M20 7c4 6 6 9 4 14-1 3-7 3-8 0-2-5 0-8 4-14z" fill="rgba(224,123,57,0.35)"/>');
    case 'fire_pit':
      return wrap('<ellipse cx="20" cy="27" rx="13" ry="6"/><path d="M20 8c5 7 5 11 0 16-5-5-5-9 0-16z" fill="rgba(224,123,57,0.4)"/>');
    case 'leaf_shelter':
      return wrap('<path d="M6 31L20 11l14 20H6z"/><path d="M14 22l6-3 6 3"/>');
    case 'log_cabin':
      return wrap('<path d="M5 18L20 7l15 11"/><path d="M8 17v15h24V17"/><path d="M17 32v-9h6v9"/>');
    case 'defensive_wall':
      return wrap('<path d="M7 33V13l3-5 3 5v20M17 33V13l3-5 3 5v20M27 33V13l3-5 3 5v20"/>');
    case 'drying_rack':
      return wrap('<path d="M9 32V11M31 32V11M6 14h28"/><path d="M15 14v8M20 14v10M25 14v7"/>');
    case 'standing_torch':
      return wrap('<path d="M20 34V16"/><path d="M15 34h10"/><path d="M20 6c3 4 4 7 0 10-4-3-3-6 0-10z" fill="rgba(224,123,57,0.45)"/>');
    case 'skull_effigy':
      return wrap('<path d="M20 34V13M13 20l14-6M13 14l14 6"/><circle cx="20" cy="9" r="4"/>');
    case 'water_collector':
      return wrap('<path d="M10 15h20v6l-10 4-10-4v-6z"/><path d="M10 15v18M30 15v18M20 10c2 2 2 4 0 4s-2-2 0-4z"/>');
    default:
      return wrap('<rect x="8" y="8" width="24" height="24"/>');
  }
}
