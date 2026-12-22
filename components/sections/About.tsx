import type { Profile } from '@/content/profiles';

export default function About({ profile }: { profile: Profile }) {
  const { heading, paragraphs, stats } = profile.about;
  return (
    <section
      id="about"
      style={{ borderTop: '1px solid var(--line)' }}
      className="py-24 px-8"
    >
      <div className="max-w-[1180px] mx-auto">
        <p style={{ color: 'var(--gold)' }} className="m-0 mb-5 text-[12px] font-medium tracking-[.22em] uppercase">
          01 / About Me
        </p>

        <div
          className="stack-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr .8fr',
            gap: '76px',
            alignItems: 'start',
          }}
        >
          {/* Bio */}
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-lora, Lora, Georgia, serif)',
                fontSize: 'clamp(28px,4.4vw,38px)',
                color: 'var(--navy)',
                letterSpacing: '-.01em',
                maxWidth: '24ch',
                textWrap: 'pretty',
              } as React.CSSProperties}
              className="m-0 mb-[30px] leading-[1.25] font-semibold"
            >
              {heading}
            </h2>

            {paragraphs.map((para, i) => (
              <p
                key={i}
                style={{ color: 'var(--txt)', maxWidth: '64ch', textWrap: 'pretty' } as React.CSSProperties}
                className="m-0 mb-5 text-[16px] leading-[1.9] font-light last:mb-0"
              >
                {para}
              </p>
            ))}
          </div>

          {/* Stats grid */}
          <div
            className="stats-grid unstick"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '14px',
              position: 'sticky',
              top: 'calc(var(--hdr-h, 92px) + 32px)',
            }}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                style={{
                  borderLeft: '3px solid var(--gold)',
                  background: 'var(--surface)',
                  borderTop: '1px solid var(--line-soft)',
                  borderRight: '1px solid var(--line-soft)',
                  borderBottom: '1px solid var(--line-soft)',
                  padding: '20px 18px',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-lora, Lora, Georgia, serif)',
                    color: 'var(--navy)',
                    fontSize: '32px',
                    fontWeight: 600,
                    lineHeight: 1.05,
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{ color: 'var(--txt)', opacity: 0.65 }}
                  className="mt-[10px] text-[11px] leading-[1.5] tracking-[.1em] uppercase"
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
