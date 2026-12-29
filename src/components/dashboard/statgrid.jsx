export default function StatGrid({ items }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(({ label, value, hint, icon: Icon }) => (
        <div
          key={label}
          className="rounded-2xl border border-brand-navy/10 bg-white p-5 transition-shadow hover:shadow-[0_20px_50px_-40px_rgba(16,43,78,0.6)]"
        >
          <div className="flex items-center justify-between">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-brand-navy/40">{label}</p>
            {Icon ? <Icon className="h-4 w-4 text-brand-royal/60" /> : null}
          </div>
          <p className="mt-3 font-display text-[28px] font-semibold leading-none text-brand-navy">
            {value}
          </p>
          {hint ? <p className="mt-2 font-body text-[11.5px] text-brand-ink/45">{hint}</p> : null}
        </div>
      ))}
    </div>
  );
}