/** App mark: blue tile with a gauge (approved design). */
export function BrandMark({ size = 44 }: { size?: number }) {
  const inner = Math.round(size * 0.66);
  return (
    <span
      aria-hidden="true"
      style={{
        flex: '0 0 auto',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.3),
        background: 'linear-gradient(135deg, #2F86FF 0%, #1660E0 55%, #0B46B5 100%)',
        boxShadow: '0 8px 18px rgba(22,96,224,.35)',
      }}
    >
      <svg width={inner} height={inner} viewBox="0 0 32 32">
        <path d="M5 23a11 11 0 1 1 22 0" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <path d="M24.5 18.5a11 11 0 0 1 2.5 4.5" fill="none" stroke="#FFC94D" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M16 23l6.5-6.5" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <circle cx="16" cy="23" r="2.6" fill="#FFC94D" />
      </svg>
    </span>
  );
}
