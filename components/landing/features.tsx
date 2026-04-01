'use client';

const features = [
  {
    emoji: '📅',
    title: 'Weekly Planning',
    description:
      'A clear Monday to Sunday layout. Add, edit, and remove meals for each day with just a couple of clicks.',
    color: '#D1FAE5',
    textColor: '#065F46',
  },
  {
    emoji: '💡',
    title: 'Meal Suggestions',
    description:
      'Choose from a curated library of meals. Filter by type and prep time. Click once to add to any day.',
    color: '#EDE9FE',
    textColor: '#4C1D95',
  },
  {
    emoji: '🛒',
    title: 'Shopping List',
    description:
      'Generate a complete, categorized shopping list from your week\'s meals instantly. Check off items as you shop.',
    color: '#FEF3C7',
    textColor: '#92400E',
  },
  {
    emoji: '⭐',
    title: 'Save Favourites',
    description:
      'Save the meals you love for quick access. Build your personal menu library over time.',
    color: '#FCE7F3',
    textColor: '#831843',
  },
  {
    emoji: '✏️',
    title: 'Custom Meals',
    description:
      "Don't see your favourite meal? Add any custom meal directly to your planner with a simple input.",
    color: '#DBEAFE',
    textColor: '#1E40AF',
  },
  {
    emoji: '💾',
    title: 'Auto-saved',
    description:
      'Your plan is automatically saved locally. Come back anytime — your week is right where you left it.',
    color: '#F0FDF4',
    textColor: '#166534',
  },
];

export default function Features() {
  return (
    <section
      id="features"
      style={{
        padding: '100px 24px',
        background: 'var(--white)',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Section header */}
        <div style={{ maxWidth: '520px', marginBottom: '60px' }}>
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
            Features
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
            Everything you need,{' '}
            <span style={{ color: 'var(--forest)', fontStyle: 'italic' }}>
              nothing you don't
            </span>
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '16px', lineHeight: 1.7 }}>
            MealPlanner is built around what actually matters — speed, simplicity, and helping you get
            food on the table without the stress.
          </p>
        </div>

        {/* Features grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {features.map((feature, i) => (
            <div
              key={i}
              className="card"
              style={{
                padding: '28px',
                transition: 'all 0.25s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.transform = 'translateY(-3px)';
                el.style.boxShadow = 'var(--shadow-md)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = 'var(--shadow-sm)';
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: feature.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '22px',
                  marginBottom: '16px',
                }}
              >
                {feature.emoji}
              </div>
              <h3
                style={{
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: 'var(--charcoal)',
                  marginBottom: '8px',
                  letterSpacing: '-0.01em',
                }}
              >
                {feature.title}
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.65 }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
