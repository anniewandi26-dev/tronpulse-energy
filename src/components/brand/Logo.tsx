export function Logo({ inverted = false }: { inverted?: boolean }) {
  const ink = inverted ? "#F8FAFC" : "#0F172A";
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill={inverted ? "#1E293B" : "#0F172A"} />
        <path d="M8 22.5 16 7.5l8 15" fill="none" stroke="#E11D48" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M11.2 18.2h9.6" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="7.5" r="1.5" fill="#F8FAFC" />
      </svg>
      <span className="leading-tight">
        <span className="block text-[15px] font-semibold tracking-tight" style={{ color: ink }}>
          TronPulse
        </span>
        <span className={`block text-[10px] font-medium uppercase tracking-[0.16em] ${inverted ? "text-slate-400" : "text-slate-500"}`}>
          Energy
        </span>
      </span>
    </span>
  );
}
