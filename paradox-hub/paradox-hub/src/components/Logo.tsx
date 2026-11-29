export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stopColor="#7C3AED" /><stop offset="1" stopColor="#22D3EE" /></linearGradient></defs>
      <g className="orbit-a" style={{ transformOrigin: '32px 32px' }}>
        <ellipse cx="32" cy="32" rx="26" ry="11" fill="none" stroke="url(#lg)" strokeWidth="3" transform="rotate(-25 32 32)" />
        <circle cx="55" cy="22" r="4" fill="#22D3EE" />
      </g>
      <circle cx="32" cy="32" r="8" fill="#6366F1" />
    </svg>
  );
}

export function OrbitGraphic() {
  const planets = [[160, 20, 8, '#22D3EE'], [160, 300, 6, '#7C3AED']] as const;
  return (
    <svg viewBox="0 0 320 320" className="w-full max-w-md" role="img" aria-label="Animated orbital graphic of the Paradox ecosystem">
      <defs><radialGradient id="core"><stop offset="0" stopColor="#6366F1" /><stop offset="1" stopColor="#7C3AED" /></radialGradient></defs>
      <circle cx="160" cy="160" r="140" fill="none" stroke="rgb(var(--line))" strokeDasharray="3 6" />
      <circle cx="160" cy="160" r="95" fill="none" stroke="rgb(var(--line))" />
      <g className="orbit-a">{planets.map(([x, y, r, c], i) => <circle key={i} cx={x} cy={y} r={r} fill={c} />)}</g>
      <g className="orbit-b"><circle cx="65" cy="160" r="7" fill="#6366F1" /><circle cx="255" cy="160" r="5" fill="#22D3EE" /></g>
      <circle cx="160" cy="160" r="38" fill="url(#core)" />
      <circle cx="160" cy="160" r="52" fill="none" stroke="#7C3AED" strokeOpacity=".4" />
    </svg>
  );
}
