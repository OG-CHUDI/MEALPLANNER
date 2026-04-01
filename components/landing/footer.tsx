'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--forest)',
        color: 'rgba(255,255,255,0.7)',
        padding: '48px 24px',
      }}
    >
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              background: 'rgba(255,255,255,0.15)',
              borderRadius: '7px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
            }}
          >
            🥗
          </div>
          <span
            style={{
              fontFamily: 'Fraunces, serif',
              fontWeight: 600,
              fontSize: '18px',
              color: 'rgba(255,255,255,0.9)',
            }}
          >
            MealPlanner
          </span>
        </div>

        {/* Links */}
        <nav style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          {[
            { label: 'Features', href: '#features' },
            { label: 'How it works', href: '#how-it-works' },
            { label: 'Dashboard', href: '/dashboard' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{
                color: 'rgba(255,255,255,0.6)',
                textDecoration: 'none',
                fontSize: '14px',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.95)';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.6)';
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>
          © {new Date().getFullYear()} MealPlanner
        </p>
      </div>
    </footer>
  );
}
