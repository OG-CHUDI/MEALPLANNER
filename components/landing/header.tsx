'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(250, 247, 240, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            textDecoration: 'none',
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              background: 'var(--forest)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px',
            }}
          >
            🥗
          </div>
          <span
            style={{
              fontFamily: 'Fraunces, serif',
              fontWeight: 600,
              fontSize: '20px',
              color: 'var(--forest)',
              letterSpacing: '-0.02em',
            }}
          >
            MealPlanner
          </span>
        </Link>

        {/* Nav */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <a
            href="#features"
            style={{
              padding: '8px 14px',
              color: 'var(--muted)',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: 500,
              borderRadius: '8px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLAnchorElement).style.color = 'var(--charcoal)';
              (e.target as HTMLAnchorElement).style.background = 'var(--cream-dark)';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLAnchorElement).style.color = 'var(--muted)';
              (e.target as HTMLAnchorElement).style.background = 'transparent';
            }}
          >
            Features
          </a>
          <a
            href="#how-it-works"
            style={{
              padding: '8px 14px',
              color: 'var(--muted)',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: 500,
              borderRadius: '8px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLAnchorElement).style.color = 'var(--charcoal)';
              (e.target as HTMLAnchorElement).style.background = 'var(--cream-dark)';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLAnchorElement).style.color = 'var(--muted)';
              (e.target as HTMLAnchorElement).style.background = 'transparent';
            }}
          >
            How it Works
          </a>
          <Link
            href="/dashboard"
            className="btn btn-primary"
            style={{ marginLeft: '8px', fontSize: '14px', padding: '9px 20px' }}
          >
            Start Planning →
          </Link>
        </nav>
      </div>
    </header>
  );
}
