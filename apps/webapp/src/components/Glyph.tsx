/**
 * Professional line icons replacing emoji across the app (owner: "emoji icons look cartoonish").
 * <Glyph e="📝" /> maps a legacy emoji to a stroke icon; unknown emoji fall back to a neutral dot.
 */
const P: Record<string, string> = {
  text: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h5"/>',
  photo: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10l5-3v10l-5-3z"/>',
  aid: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M12 11v6M9 14h6"/>',
  extinguisher: '<path d="M10 8h4v13h-4z"/><path d="M12 8V5h4"/><path d="M8 5h4"/><path d="M14 11h2a2 2 0 0 1 2 2v1"/>',
  car: '<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13" r="1"/><circle cx="16.5" cy="13" r="1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  puzzle: '<path d="M10 4a2 2 0 1 1 4 0v2h4v4h-2a2 2 0 1 0 0 4h2v4h-4v-2a2 2 0 1 0-4 0v2H6v-4h2a2 2 0 1 0 0-4H6V6h4z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/>',
  siren: '<path d="M7 18v-6a5 5 0 0 1 10 0v6"/><path d="M4 18h16v3H4z"/><path d="M12 3v2M4.5 6l1.5 1.5M19.5 6 18 7.5"/>',
  triangle: '<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5h.01"/>',
  vest: '<path d="M8 3l4 3 4-3 3 3v15H5V6z"/><path d="M12 6v15M5 13h14"/>',
  bandage: '<rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M10.5 10.5h.01M13.5 13.5h.01M10.5 13.5h.01M13.5 10.5h.01"/>',
  scroll: '<path d="M8 3h10v15a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-2h11v2a3 3 0 0 0 3 3"/><path d="M8 3a2 2 0 0 0-2 2v11"/><path d="M10 8h5M10 12h5"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
  call: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  speak: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
  police: '<path d="M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="M9 12l2 2 4-4"/>',
  light: '<rect x="8" y="2" width="8" height="20" rx="3"/><circle cx="12" cy="7" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="17" r="1.6"/>',
  walk: '<circle cx="13" cy="4" r="2"/><path d="M10 22l2-7 3 3v6M8 12l2-4 4 1 3 4"/>',
  speed: '<path d="M5 18a8 8 0 1 1 14 0"/><path d="M12 14l4-4"/><circle cx="12" cy="14" r="1.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M8 7h7"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/><path d="M22 9v6"/>',
  doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  wait: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shuffle: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6M4 4l5 5"/>',
  tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  work: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
  cone: '<path d="M10 3h4l5 16H5z"/><path d="M8 10h8M6.5 15h11M3 21h18"/>',
  dot: '<circle cx="12" cy="12" r="3"/>',
};
const E2K: Record<string, string> = {
  '📝': 'text', '🖼': 'photo', '🎥': 'video', '🚑': 'aid', '🧯': 'extinguisher', '🚗': 'car', '🔎': 'search', '⚡': 'bolt',
  '🧩': 'puzzle', '🎯': 'target', '🧠': 'brain', '🚨': 'siren', '🔺': 'triangle', '🦺': 'vest', '🩹': 'bandage', '📜': 'scroll',
  '📱': 'phone', '📞': 'call', '🗣️': 'speak', '🗣': 'speak', '🚓': 'police', '🚦': 'light', '🚸': 'walk', '👤': 'user', '💳': 'card',
  '🌐': 'globe', '💬': 'chat', '📘': 'book', '🎓': 'cap', '📄': 'doc', '🗺': 'map', '🏢': 'building', '🔊': 'sound', '🎙': 'mic',
  '⏹': 'stop', '⏳': 'wait', '🔀': 'shuffle', '🏷': 'tag', '🧑‍💼': 'work', '🚧': 'cone', '⚠️': 'triangle', '👮': 'police',
};

export function Glyph({ e, name, size = 24, stroke = 2 }: { e?: string; name?: string; size?: number; stroke?: number }) {
  const key = name ?? (e ? E2K[e.trim()] ?? 'dot' : 'dot');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ display: 'block', flex: 'none' }}
      dangerouslySetInnerHTML={{ __html: P[key] ?? P.dot }}
    />
  );
}

/** Mini road-sign shapes for the sign categories. */
export function SignShape({ kind, size = 30 }: { kind: string; size?: number }) {
  const s = size;
  switch (kind) {
    case 'warning':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6 60 56H4z" fill="#FFD23F" stroke="#D62828" strokeWidth="6" strokeLinejoin="round" /></svg>
      );
    case 'prohibition':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="#FFFFFF" stroke="#D62828" strokeWidth="8" /></svg>
      );
    case 'mandatory':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#1E5BB8" /><path d="M32 46V20M22 30l10-10 10 10" fill="none" stroke="#FFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      );
    case 'information':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" aria-hidden="true"><rect x="5" y="5" width="54" height="54" rx="8" fill="#1E5BB8" /><path d="M32 28v18M32 19v.5" stroke="#FFF" strokeWidth="7" strokeLinecap="round" /></svg>
      );
    case 'additional':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="16" width="52" height="32" rx="4" fill="#FFFFFF" stroke="#0D2242" strokeWidth="4" /><path d="M18 32h28" stroke="#0D2242" strokeWidth="4" strokeLinecap="round" /></svg>
      );
    case 'direction':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" aria-hidden="true"><rect x="5" y="14" width="54" height="36" rx="6" fill="#15803D" /><path d="M16 32h28M36 24l8 8-8 8" fill="none" stroke="#FFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      );
    case 'traffic_light':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" aria-hidden="true"><rect x="20" y="4" width="24" height="56" rx="8" fill="#0D2242" /><circle cx="32" cy="17" r="6" fill="#EF4444" /><circle cx="32" cy="32" r="6" fill="#F59E0B" /><circle cx="32" cy="47" r="6" fill="#22C55E" /></svg>
      );
    case 'road_markings':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="4" width="48" height="56" rx="6" fill="#5E6F86" /><path d="M32 10v10M32 28v8M32 44v10" stroke="#FFF" strokeWidth="5" strokeLinecap="round" /></svg>
      );
    case 'traffic_controller':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#EAF3FF" /><circle cx="32" cy="20" r="7" fill="#1660E0" /><path d="M18 52c2-10 8-16 14-16s12 6 14 16" fill="#1660E0" /><path d="M12 30h12M40 30h12" stroke="#1660E0" strokeWidth="5" strokeLinecap="round" /></svg>
      );
    case 'dashboard':
      return (
        <svg width={s} height={s} viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="34" r="26" fill="#0E1B3D" /><path d="M14 40a18 18 0 1 1 36 0" fill="none" stroke="#22B8FF" strokeWidth="5" strokeLinecap="round" /><path d="M32 40l10-10" stroke="#FF5A5F" strokeWidth="4" strokeLinecap="round" /></svg>
      );
    default:
      return <Glyph name="dot" size={s} />;
  }
}
