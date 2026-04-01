import Link from 'next/link';

const steps = [
  {
    number: '01',
    title: 'Add meals to your week',
    description:
      'Browse meal suggestions or type your own. Click any suggestion to instantly add it to a day. Works in under 2 clicks.',
    emoji: '🍽️',
  },
  {
    number: '02',
    title: 'Organise your plan',
    description:
      'Edit, remove, and rearrange meals across the week. Save your favourites to a personal library for quick re-use.',
    emoji: '📋',
  },
  {
    number: '03',
    title: 'Generate your shopping list',
    description:
      'Hit the button and get a complete, categorised grocery list built from everything on your plan. Check items off as you shop.',
    emoji: '🛒',
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      style={{
        padding: '100px 24px',
        background: 'var(--cream)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px',
          height: '700px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(122, 158, 138, 0.08) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative' }}>
        {/* Section header */}
        <div
          style={{
            textAlign: 'center',
            maxWidth: '560px',
            margin: '0 auto 70px',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'var(--cream-dark)',
              color: 'var(--forest)',
              padding: '5px 12px',
              borderRadius: '99px',
              fontSize: '12px',
              fontWeight: 600,
              marginBottom: '16px',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            How it works
          </div>
          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontFamily: 'Fraunces, serif',
              fontWeight: 600,
              color: 'var(--charcoal)',
              letterSpacing: '-0.02em',
              marginBottom: '14px',
            }}
          >
            From zero to a full week's plan{' '}
            <span style={{ color: 'var(--terracotta)', fontStyle: 'italic' }}>
              in minutes
            </span>
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '16px', lineHeight: 1.7 }}>
            The whole flow is designed to get you planning and out the door as fast as possible.
          </p>
        </div>

        {/* Steps */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px',
            position: 'relative',
          }}
        >
          {steps.map((step, i) => (
            <div
              key={i}
              style={{
                position: 'relative',
                textAlign: 'center',
                padding: '40px 28px',
              }}
            >
              {/* Step number */}
              <div
                style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: '72px',
                  fontWeight: 700,
                  color: 'rgba(30, 58, 47, 0.06)',
                  lineHeight: 1,
                  marginBottom: '-16px',
                  letterSpacing: '-0.04em',
                }}
              >
                {step.number}
              </div>

              {/* Emoji icon */}
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  background: 'var(--white)',
                  boxShadow: 'var(--shadow-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px',
                  margin: '0 auto 20px',
                  border: '1px solid var(--border)',
                }}
              >
                {step.emoji}
              </div>

              <h3
                style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: '20px',
                  fontWeight: 600,
                  color: 'var(--charcoal)',
                  letterSpacing: '-0.01em',
                  marginBottom: '10px',
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontSize: '15px',
                  color: 'var(--muted)',
                  lineHeight: 1.7,
                  maxWidth: '260px',
                  margin: '0 auto',
                }}
              >
                {step.description}
              </p>

              {/* Connector arrow (between steps) */}
              {i < steps.length - 1 && (
                <div
                  style={{
                    position: 'absolute',
                    right: '-16px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--sage)',
                    fontSize: '20px',
                    display: 'none', // hidden on mobile, shown via CSS for larger screens
                  }}
                  className="step-arrow"
                >
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <Link
            href="/dashboard"
            className="btn btn-primary"
            style={{ fontSize: '15px', padding: '14px 32px' }}
          >
            Start Planning for Free →
          </Link>
          <p style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '12px' }}>
            No sign-up required. Your data stays on your device.
          </p>
        </div>
      </div>
    </section>
  );
}
