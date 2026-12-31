import Reveal from '@/components/site/reveal';

const ORIGIN = { x: 620, y: 258, label: 'India' };

const DESTINATIONS = [
  { x: 565, y: 238, label: 'Dubai' },
  { x: 472, y: 158, label: 'London' },
  { x: 250, y: 188, label: 'New York' },
  { x: 728, y: 332, label: 'Singapore' },
  { x: 858, y: 396, label: 'Sydney' },
  { x: 528, y: 372, label: 'Johannesburg' },
];

const PLANES_ON = [1, 2, 3, 4];

const arcPath = (dest) => {
  const cx = (ORIGIN.x + dest.x) / 2;
  const cy = Math.min(ORIGIN.y, dest.y) - 72;
  return `M${ORIGIN.x},${ORIGIN.y} Q${cx},${cy} ${dest.x},${dest.y}`;
};

function Pin({ point, color, big, delay }) {
  return (
    <g>
      <circle
        cx={point.x}
        cy={point.y}
        r={big ? 5 : 4}
        fill={color}
        filter="url(#bodhGlow)"
      />
      <circle
        cx={point.x}
        cy={point.y}
        r={big ? 5 : 4}
        fill="none"
        stroke={color}
        strokeWidth={big ? 1.6 : 1.2}
      >
        <animate
          attributeName="r"
          values={`${big ? 5 : 4};${big ? 16 : 12};${big ? 5 : 4}`}
          dur="2.6s"
          begin={`${delay}s`}
          repeatCount="indefinite"
        />
        <animate
          attributeName="opacity"
          values="0.85;0;0.85"
          dur="2.6s"
          begin={`${delay}s`}
          repeatCount="indefinite"
        />
      </circle>
      <text
        x={point.x}
        y={point.y + (big ? 22 : 18)}
        textAnchor="middle"
        className="fill-white/85 font-mono"
        style={{ fontSize: big ? 11 : 9, letterSpacing: '0.18em', textTransform: 'uppercase' }}
      >
        {point.label}
      </text>
    </g>
  );
}

export default function GlobalFlight() {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-20 text-white sm:py-28">
      <div className="absolute inset-0 hairline-grid opacity-40" />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(circle at 62% 48%, rgba(242,140,56,0.16), transparent 55%)' }}
      />
      <div className="container-bodh relative">
        <div className="max-w-2xl">
          <Reveal>
            <p className="label-mono flex items-center gap-3 text-brand-orange">
              <span className="inline-block h-px w-8 bg-current opacity-60" />
              Global logistics network
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-balance text-3xl leading-[1.08] sm:text-4xl lg:text-[2.7rem]">
              From India to the World — Your Products Are on Their Way.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-[17px]">
              Every order is consolidated at our India warehouse and routed by air, sea or surface — with live milestones from pickup to your doorstep, wherever in the world that is.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative mt-12 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-3 sm:p-6">
            <svg
              viewBox="0 0 1000 480"
              className="h-auto w-full"
              role="img"
              aria-label="Animated map showing shipping routes from India to global destinations"
            >
              <defs>
                <linearGradient id="bodhArc" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#F28C38" />
                  <stop offset="1" stopColor="#1E5AA8" />
                </linearGradient>
                <filter id="bodhGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {DESTINATIONS.map((dest, i) => {
                const d = arcPath(dest);
                return (
                  <g key={dest.label}>
                    <path
                      d={d}
                      fill="none"
                      stroke="url(#bodhArc)"
                      strokeWidth={1.4}
                      strokeLinecap="round"
                      className="bodh-flight-arc"
                      style={{ animationDelay: `${i * 0.18}s` }}
                    />
                    {PLANES_ON.includes(i) ? (
                      <g>
                        <path
                          d="M -10 -3.2 L 11 0 L -10 3.2 L -5 0 Z"
                          fill="#F28C38"
                          filter="url(#bodhGlow)"
                        />
                        <animateMotion
                          dur={`${6 + i * 0.7}s`}
                          begin={`${i * 0.6}s`}
                          repeatCount="indefinite"
                          rotate="auto"
                          path={d}
                        />
                      </g>
                    ) : null}
                  </g>
                );
              })}

              {DESTINATIONS.map((dest, i) => (
                <Pin key={`pin-${dest.label}`} point={dest} color="#9FC4F2" big={false} delay={i * 0.4} />
              ))}

              <Pin point={ORIGIN} color="#F28C38" big delay={0.2} />
            </svg>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {DESTINATIONS.map((dest) => (
              <span
                key={dest.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/80"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
                {dest.label}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}