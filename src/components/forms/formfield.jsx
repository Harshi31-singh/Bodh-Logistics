export default function FormField({ label, error, hint, className = '', children }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="font-body text-[12.5px] font-semibold text-brand-navy">{label}</span>
        {hint ? <span className="font-body text-[11px] text-brand-ink/40">{hint}</span> : null}
      </span>
      {children}
      {error ? <span className="mt-1.5 block text-[11.5px] font-medium text-red-600">{error}</span> : null}
    </label>
  );
}