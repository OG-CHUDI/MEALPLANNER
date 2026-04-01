'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import WeeklyPlanner from '@/components/dashboard/weekly-planner';
import MealSuggestionsPanel from '@/components/dashboard/meal-suggestions';
import ShoppingList from '@/components/shopping-list';
import { useMealPlanner } from '@/context/meal-planner-context';

export default function DashboardPage() {
  const {
    state,
    generateShoppingList,
    toggleSuggestionsPanel,
    clearWeek,
  } = useMealPlanner();

  const { weekPlan, shoppingList, suggestionsPanelOpen } = state;
  const totalMeals = weekPlan.reduce((acc, d) => acc + d.meals.length, 0);

  // Listen for clearWeek event from weekly planner
  useEffect(() => {
    const handler = () => clearWeek();
    document.addEventListener('clearWeek', handler);
    return () => document.removeEventListener('clearWeek', handler);
  }, [clearWeek]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        overflow: 'hidden',
        background: 'var(--cream)',
      }}
    >
      {/* Dashboard Header / Navbar */}
      <header
        style={{
          background: 'var(--white)',
          borderBottom: '1px solid var(--border)',
          padding: '0 20px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
          zIndex: 20,
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            textDecoration: 'none',
          }}
        >
          <div
            style={{
              width: '28px',
              height: '28px',
              background: 'var(--forest)',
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
              color: 'var(--forest)',
              letterSpacing: '-0.02em',
            }}
          >
            MealPlanner
          </span>
        </Link>

        {/* Action bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Week summary pill */}
          {totalMeals > 0 && (
            <div
              style={{
                background: 'var(--sage-light)',
                color: 'var(--forest)',
                padding: '5px 12px',
                borderRadius: '99px',
                fontSize: '12px',
                fontWeight: 600,
              }}
            >
              {totalMeals} meal{totalMeals !== 1 ? 's' : ''} planned
            </div>
          )}

          {/* Suggestions toggle */}
          <button
            onClick={toggleSuggestionsPanel}
            className={`btn ${suggestionsPanelOpen ? 'btn-primary' : 'btn-secondary'}`}
            style={{ fontSize: '13px', padding: '8px 16px' }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              style={{ flexShrink: 0 }}
            >
              <circle
                cx="7"
                cy="7"
                r="5.5"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M7 4.5V7.5M7 9.5V9.6"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            Browse Meals
          </button>

          {/* Generate Shopping List */}
          <button
            onClick={generateShoppingList}
            className="btn btn-terracotta"
            style={{ fontSize: '13px', padding: '8px 16px' }}
            disabled={totalMeals === 0}
            title={totalMeals === 0 ? 'Add meals first' : 'Generate shopping list'}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              style={{ flexShrink: 0 }}
            >
              <path
                d="M2 2H3.5L5.5 9H10.5L12 4.5H5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="6" cy="11" r="0.8" fill="currentColor" />
              <circle cx="10" cy="11" r="0.8" fill="currentColor" />
            </svg>
            Shopping List
            {shoppingList.length > 0 && (
              <span
                style={{
                  background: 'rgba(255,255,255,0.25)',
                  padding: '1px 6px',
                  borderRadius: '99px',
                  fontSize: '11px',
                  fontWeight: 700,
                }}
              >
                {shoppingList.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main content area */}
      <main
        style={{
          flex: 1,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <WeeklyPlanner />
      </main>

      {/* Panels and Modals */}
      <MealSuggestionsPanel />
      <ShoppingList />
    </div>
  );
}
