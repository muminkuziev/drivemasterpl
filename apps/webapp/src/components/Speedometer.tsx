import { useId } from 'react';

interface Props {
  value: number;
  max?: number;
  pass?: number;
  size?: number;
  label?: string;
  passLabel?: string;
  ariaLabel: string;
}

const A0 = 135;
const A1 = 405;

/** Exam score as a modern car-cluster speedometer (approved design, 2026-12-07). */
export function Speedometer({ value, max = 74, pass = 68, size = 220, label = '', passLabel = '', ariaLabel }: Props) {
  const uid = useId().replace(/:/g, '');
  const v = Math.max(0, Math.min(max, value));
  const ang = (x: number) => A0 + ((A1 - A0) * x) / max;
  const pt = (a: number, r: number) => {
    const t = (a * Math.PI) / 180;
    return [120 + r * Math.cos(t), 120 + r * Math.sin(t)] as const;
  };
  const arc = (x0: number, x1: number, r: number) => {
    const [ax, ay] = pt(ang(x0), r);
    const [bx, by] = pt(ang(x1), r);
    const large = ang(x1) - ang(x0) > 180 ? 1 : 0;
    return `M${ax.toFixed(1)} ${ay.toFixed(1)} A${r} ${r} 0 ${large} 1 ${bx.toFixed(1)} ${by.toFixed(1)}`;
  };
  const minor: string[] = [];
  const major: string[] = [];
  for (let x = 0; x <= max; x += 2) {
    const isMajor = x % 10 === 0;
    const [ax, ay] = pt(ang(x), 84);
    const [bx, by] = pt(ang(x), 84 - (isMajor ? 9 : 5));
    (isMajor ? major : minor).push(`M${ax.toFixed(1)} ${ay.toFixed(1)} L${bx.toFixed(1)} ${by.toFixed(1)}`);
  }
  const nums = [];
  for (let x = 0; x <= max - 4; x += 10) {
    const [nx, ny] = pt(ang(x), 64);
    nums.push(
      <text key={x} x={nx.toFixed(1)} y={(ny + 3.5).toFixed(1)}>
        {x}
      </text>,
    );
  }
  const a = ang(v);
  const [tx, ty] = pt(a, 90);
  const [bx, by] = pt(a, 38);
  const [lx, ly] = pt(a + 90, 2.6);
  const [rx, ry] = pt(a - 90, 2.6);
  const needle = `M${(bx + lx - 120).toFixed(1)} ${(by + ly - 120).toFixed(1)} L${tx.toFixed(1)} ${ty.toFixed(1)} L${(bx + rx - 120).toFixed(1)} ${(by + ry - 120).toFixed(1)} Z`;
  const [ex, ey] = pt(a, 92);
  return (
    <svg viewBox="0 0 240 240" width={size} height={size} role="img" aria-label={ariaLabel} style={{ display: 'block', maxWidth: '100%', height: 'auto' }}>
      <defs>
        <radialGradient id={`${uid}b`} cx="50%" cy="38%" r="70%">
          <stop offset="0" stopColor="#1F3768" />
          <stop offset=".7" stopColor="#0E1B3D" />
          <stop offset="1" stopColor="#070F26" />
        </radialGradient>
        <linearGradient id={`${uid}p`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#2F6BFF" />
          <stop offset=".6" stopColor="#22B8FF" />
          <stop offset="1" stopColor="#5CF0FF" />
        </linearGradient>
        <radialGradient id={`${uid}h`} cx="50%" cy="35%" r="65%">
          <stop offset="0" stopColor="#22345E" />
          <stop offset="1" stopColor="#0A1430" />
        </radialGradient>
        <filter id={`${uid}g`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx="120" cy="120" r="118" fill={`url(#${uid}b)`} />
      <circle cx="120" cy="120" r="117" fill="none" stroke="#FFFFFF" strokeOpacity=".14" strokeWidth="2" />
      <path d={arc(0, max, 96)} fill="none" stroke="#1D2E55" strokeWidth="10" strokeLinecap="round" />
      {v > 0 && <path d={arc(0, v, 96)} fill="none" stroke={`url(#${uid}p)`} strokeWidth="10" strokeLinecap="round" filter={`url(#${uid}g)`} />}
      <path d={arc(pass, max, 108)} fill="none" stroke="#FFB020" strokeWidth="4" strokeLinecap="round" filter={`url(#${uid}g)`} />
      <path d={minor.join(' ')} stroke="#8FA6D6" strokeOpacity=".55" strokeWidth="1.6" strokeLinecap="round" />
      <path d={major.join(' ')} stroke="#FFFFFF" strokeOpacity=".9" strokeWidth="2.4" strokeLinecap="round" />
      <g fontFamily="Inter, sans-serif" fontSize="10" fontWeight="700" fill="#C7D5F2" textAnchor="middle">
        {nums}
      </g>
      <path d={needle} fill="#FF5A5F" filter={`url(#${uid}g)`} />
      <circle cx={ex.toFixed(1)} cy={ey.toFixed(1)} r="4" fill="#FFFFFF" filter={`url(#${uid}g)`} />
      <circle cx="120" cy="120" r="36" fill={`url(#${uid}h)`} stroke="#FFFFFF" strokeOpacity=".12" strokeWidth="1.5" />
      <text x="120" y="127" textAnchor="middle" fontFamily="Manrope, Inter, sans-serif" fontSize="27" fontWeight="800" fill="#FFFFFF">
        {Math.round(value)}
      </text>
      <text x="120" y="142" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="8" fontWeight="700" letterSpacing="1.2" fill="#8FB4FF">
        / {max}
      </text>
      {label && (
        <text x="120" y="196" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="800" letterSpacing="2.4" fill="#5CF0FF">
          {label}
        </text>
      )}
      {passLabel && (
        <text x="120" y="210" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="8" fontWeight="700" letterSpacing="1" fill="#FFB020">
          {passLabel}
        </text>
      )}
    </svg>
  );
}
