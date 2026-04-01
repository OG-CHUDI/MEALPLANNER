import Link from 'next/link';

export default function Hero() {
  return (
    <section
      style={{
        minHeight: '92vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px 60px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decorative elements */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(122, 158, 138, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '0%',
          left: '-5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(196, 98, 58, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{ maxWidth: '1100px', width: '100%', margin: '0 auto' }}
        className="animate-fade-in"
      >
        {/* Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: 'var(--sage-light)',
            color: 'var(--forest)',
            padding: '6px 14px',
            borderRadius: '99px',
            fontSize: '13px',
            fontWeight: 600,
            marginBottom: '24px',
            letterSpacing: '0.02em',
          }}
        >
          <span>✦</span>
          <span>Weekly meal planning, simplified</span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: 'clamp(40px, 7vw, 72px)',
            fontFamily: 'Fraunces, serif',
            fontWeight: 600,
            color: 'var(--charcoal)',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            maxWidth: '740px',
            marginBottom: '20px',
          }}
        >
          Plan your meals for the{' '}
          <span
            style={{
              color: 'var(--forest)',
              fontStyle: 'italic',
            }}
          >
            week
          </span>{' '}
          in minutes
        </h1>

        {/* Subtext */}
        <p
          style={{
            fontSize: '18px',
            color: 'var(--muted)',
            maxWidth: '520px',
            lineHeight: 1.7,
            marginBottom: '36px',
          }}
        >
          Stop stressing about what to eat. Build your weekly menu, save your
          favourite meals, and get a shopping list — all in one place.
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link
            href="/dashboard"
            className="btn btn-primary"
            style={{ fontSize: '15px', padding: '12px 28px' }}
          >
            Start Planning Free →
          </Link>
          <a
            href="#how-it-works"
            className="btn btn-secondary"
            style={{ fontSize: '15px', padding: '12px 28px' }}
          >
            See how it works
          </a>
        </div>

        {/* Social proof */}
        <div
          style={{
            marginTop: '28px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            color: 'var(--muted)',
            fontSize: '13px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {'★★★★★'.split('').map((s, i) => (
              <span key={i} style={{ color: 'var(--gold)', fontSize: '14px' }}>
                {s}
              </span>
            ))}
          </div>
          <span>No account needed · Works offline</span>
        </div>
      </div>

      {/* Planner Preview */}
      <div
        style={{
          width: '100%',
          maxWidth: '1000px',
          margin: '60px auto 0',
          animation: 'slideInUp 0.6s ease 0.2s both',
        }}
      >
        <div
          className="card"
          style={{
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow:
              '0 20px 60px rgba(30, 58, 47, 0.12), 0 0 0 1px rgba(30, 58, 47, 0.06)',
          }}
        >
          {/* Preview Header */}
          <div
            style={{
              background: 'var(--forest)',
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', gap: '6px' }}>
              {['#FF6058', '#FFBE2E', '#28C941'].map((c, i) => (
                <div
                  key={i}
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: c,
                  }}
                />
              ))}
            </div>
            <span
              style={{
                color: 'rgba(255,255,255,0.6)',
                fontSize: '12px',
                fontWeight: 500,
                marginLeft: '4px',
              }}
            >
              MealPlanner · Weekly Dashboard
            </span>
          </div>

          {/* Preview Grid */}
          <div
            style={{
              padding: '20px',
              background: 'var(--cream)',
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: '8px',
            }}
          >
            {PREVIEW_DAYS.map((day) => (
              <div key={day.label}>
                <div
                  style={{
                    textAlign: 'center',
                    fontSize: '11px',
                    fontWeight: 600,
                    color:
                      day.label === 'Wed'
                        ? 'var(--white)'
                        : 'var(--muted)',
                    background:
                      day.label === 'Wed'
                        ? 'var(--forest)'
                        : 'transparent',
                    padding: '5px 4px',
                    borderRadius: '6px',
                    marginBottom: '8px',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  {day.label}
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '5px',
                  }}
                >
                  {day.meals.map((meal, i) => (
                    <div
                      key={i}
                      style={{
                        background: meal.color,
                        borderRadius: '6px',
                        padding: '6px 7px',
                        fontSize: '10px',
                        fontWeight: 500,
                        color: meal.textColor,
                        lineHeight: 1.3,
                      }}
                    >
                      <div style={{ fontSize: '13px', marginBottom: '2px' }}>
                        {meal.emoji}
                      </div>
                      {meal.name}
                    </div>
                  ))}
                  {day.empty && (
                    <div
                      style={{
                        border: '1.5px dashed var(--border)',
                        borderRadius: '6px',
                        padding: '10px 7px',
                        textAlign: 'center',
                        fontSize: '9px',
                        color: 'var(--border)',
                      }}
                    >
                      + Add meal
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Preview Footer */}
          <div
            style={{
              padding: '14px 20px',
              borderTop: '1px solid var(--border)',
              background: 'var(--white)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: '12px', color: 'var(--muted)' }}>
              12 meals planned · 3 days complete
            </span>
            <div
              style={{
                background: 'var(--terracotta)',
                color: 'var(--white)',
                padding: '6px 14px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: 600,
              }}
            >
              Generate Shopping List →
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const PREVIEW_DAYS = [
  {
    label: 'Mon',
    meals: [
      { emoji: '🥣', name: 'Oats', color: '#FEF3C7', textColor: '#92400E' },
      { emoji: '🥗', name: 'Salad', color: '#D1FAE5', textColor: '#065F46' },
      {
        emoji: '🍝',
        name: 'Pasta',
        color: '#EDE9FE',
        textColor: '#4C1D95',
      },
    ],
  },
  {
    label: 'Tue',
    meals: [
      {
        emoji: '🥑',
        name: 'Avo toast',
        color: '#FEF3C7',
        textColor: '#92400E',
      },
      { emoji: '🌯', name: 'Wrap', color: '#D1FAE5', textColor: '#065F46' },
    ],
    empty: true,
  },
  {
    label: 'Wed',
    meals: [
      {
        emoji: '🍳',
        name: 'Eggs',
        color: '#FEF3C7',
        textColor: '#92400E',
      },
      { emoji: '🍲', name: 'Soup', color: '#D1FAE5', textColor: '#065F46' },
      {
        emoji: '🐟',
        name: 'Salmon',
        color: '#EDE9FE',
        textColor: '#4C1D95',
      },
    ],
  },
  {
    label: 'Thu',
    meals: [
      {
        emoji: '🥞',
        name: 'Pancakes',
        color: '#FEF3C7',
        textColor: '#92400E',
      },
    ],
    empty: true,
  },
  {
    label: 'Fri',
    meals: [
      {
        emoji: '🫐',
        name: 'Smoothie',
        color: '#FEF3C7',
        textColor: '#92400E',
      },
      { emoji: '🥪', name: 'Tuna', color: '#D1FAE5', textColor: '#065F46' },
      { emoji: '🌮', name: 'Tacos', color: '#EDE9FE', textColor: '#4C1D95' },
    ],
  },
  {
    label: 'Sat',
    meals: [
      {
        emoji: '🥣',
        name: 'Granola',
        color: '#FEF3C7',
        textColor: '#92400E',
      },
      { emoji: '🫕', name: 'Bowl', color: '#D1FAE5', textColor: '#065F46' },
    ],
    empty: true,
  },
  {
    label: 'Sun',
    meals: [
      {
        emoji: '🍳',
        name: 'Brunch',
        color: '#FEF3C7',
        textColor: '#92400E',
      },
      { emoji: '🍛', name: 'Curry', color: '#EDE9FE', textColor: '#4C1D95' },
    ],
    empty: true,
  },
];
