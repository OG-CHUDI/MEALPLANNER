'use client';

import { useState, useMemo } from 'react';
import { useMealPlanner } from '@/context/meal-planner-context';
import { PREDEFINED_MEALS, DAY_LABELS } from '@/lib/data';
import { Meal, MealType, DayOfWeek } from '@/lib/types';

const MEAL_TYPE_COLORS: Record<MealType, string> = {
  breakfast: '#FEF3C7',
  lunch: '#D1FAE5',
  dinner: '#EDE9FE',
  snack: '#FCE7F3',
};
const MEAL_TYPE_TEXT: Record<MealType, string> = {
  breakfast: '#92400E',
  lunch: '#065F46',
  dinner: '#4C1D95',
  snack: '#831843',
};

const TABS = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Favourites'] as const;
type Tab = (typeof TABS)[number];

export default function MealSuggestionsPanel() {
  const {
    state,
    addMeal,
    toggleFavorite,
    isFavorite,
    closeSuggestionsPanel,
    setSelectedDay,
  } = useMealPlanner();
  const { selectedDay, suggestionsPanelOpen } = state;

  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('All');
  const [addedMealId, setAddedMealId] = useState<string | null>(null);

  const filteredMeals = useMemo(() => {
    let meals: Meal[] =
      activeTab === 'Favourites'
        ? state.favoriteMeals
        : PREDEFINED_MEALS.filter((m) => {
            if (activeTab === 'All') return true;
            return m.type === activeTab.toLowerCase();
          });

    if (search.trim()) {
      const q = search.toLowerCase();
      meals = meals.filter((m) => m.name.toLowerCase().includes(q));
    }
    return meals;
  }, [activeTab, search, state.favoriteMeals]);

  const handleAddMeal = (meal: Meal) => {
    if (!selectedDay) return;
    addMeal(selectedDay, meal);
    setAddedMealId(meal.id);
    setTimeout(() => setAddedMealId(null), 1200);
  };

  if (!suggestionsPanelOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeSuggestionsPanel}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(26,26,24,0.3)',
          backdropFilter: 'blur(2px)',
          zIndex: 30,
          animation: 'fadeIn 0.2s ease',
        }}
      />

      {/* Panel */}
      <div
        style={{
          position: 'fixed',
          right: 0,
          top: 0,
          bottom: 0,
          width: '380px',
          maxWidth: '100vw',
          background: 'var(--white)',
          boxShadow: '-4px 0 40px rgba(30,58,47,0.12)',
          zIndex: 31,
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideInRight 0.3s ease',
        }}
      >
        {/* Panel Header */}
        <div
          style={{
            padding: '20px 20px 16px',
            borderBottom: '1px solid var(--border)',
            background: 'var(--white)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '12px',
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: '20px',
                  fontWeight: 600,
                  color: 'var(--charcoal)',
                  letterSpacing: '-0.02em',
                }}
              >
                Meal Suggestions
              </h2>
              {selectedDay && (
                <div
                  style={{
                    marginTop: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span style={{ fontSize: '12px', color: 'var(--muted)' }}>
                    Adding to:
                  </span>
                  {/* Day selector */}
                  <select
                    value={selectedDay}
                    onChange={(e) =>
                      setSelectedDay(e.target.value as DayOfWeek)
                    }
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: 'var(--forest)',
                      background: 'var(--sage-light)',
                      border: 'none',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      outline: 'none',
                    }}
                  >
                    {Object.entries(DAY_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
            <button
              onClick={closeSuggestionsPanel}
              className="btn btn-ghost"
              style={{ padding: '6px', borderRadius: '8px' }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M13.5 4.5L4.5 13.5M4.5 4.5L13.5 13.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Search */}
          <div style={{ position: 'relative' }}>
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--muted)',
              }}
            >
              <circle
                cx="6.5"
                cy="6.5"
                r="5"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M10.5 10.5L13.5 13.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            <input
              className="input"
              placeholder="Search meals..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: '36px' }}
            />
          </div>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '4px',
            padding: '10px 20px',
            borderBottom: '1px solid var(--border)',
            overflowX: 'auto',
          }}
        >
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                border: 'none',
                transition: 'all 0.15s ease',
                background:
                  activeTab === tab ? 'var(--forest)' : 'var(--cream-dark)',
                color:
                  activeTab === tab ? 'var(--white)' : 'var(--muted)',
              }}
            >
              {tab === 'Favourites' ? '⭐ ' + tab : tab}
            </button>
          ))}
        </div>

        {/* Meals List */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '12px',
          }}
        >
          {filteredMeals.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '48px 24px',
                color: 'var(--muted)',
              }}
            >
              <div style={{ fontSize: '36px', marginBottom: '12px' }}>
                {activeTab === 'Favourites' ? '⭐' : '🔍'}
              </div>
              <p
                style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: '16px',
                  color: 'var(--charcoal)',
                  marginBottom: '6px',
                }}
              >
                {activeTab === 'Favourites'
                  ? 'No favourites yet'
                  : 'No meals found'}
              </p>
              <p style={{ fontSize: '13px' }}>
                {activeTab === 'Favourites'
                  ? 'Tap the ⭐ on any meal to save it here'
                  : 'Try a different search term'}
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {filteredMeals.map((meal) => {
                const isAdded = addedMealId === meal.id;
                const fav = isFavorite(meal.id);
                return (
                  <div
                    key={meal.id}
                    className="card"
                    style={{
                      padding: '12px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      transition: 'all 0.2s ease',
                      border: isAdded
                        ? '1.5px solid var(--sage)'
                        : '1px solid var(--border)',
                      background: isAdded
                        ? 'rgba(122, 158, 138, 0.08)'
                        : 'var(--white)',
                    }}
                  >
                    {/* Emoji */}
                    <div
                      style={{
                        fontSize: '24px',
                        width: '40px',
                        height: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: MEAL_TYPE_COLORS[meal.type],
                        borderRadius: '10px',
                        flexShrink: 0,
                      }}
                    >
                      {meal.emoji}
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: '13px',
                          color: 'var(--charcoal)',
                          marginBottom: '4px',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {meal.name}
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '10px',
                            fontWeight: 600,
                            background: MEAL_TYPE_COLORS[meal.type],
                            color: MEAL_TYPE_TEXT[meal.type],
                            padding: '2px 7px',
                            borderRadius: '99px',
                            textTransform: 'capitalize',
                          }}
                        >
                          {meal.type}
                        </span>
                        <span
                          style={{ fontSize: '11px', color: 'var(--muted)' }}
                        >
                          ⏱ {meal.prepTime}min
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div
                      style={{
                        display: 'flex',
                        gap: '4px',
                        alignItems: 'center',
                      }}
                    >
                      {/* Favourite */}
                      <button
                        onClick={() => toggleFavorite(meal)}
                        title={fav ? 'Remove from favourites' : 'Save to favourites'}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '16px',
                          padding: '4px',
                          borderRadius: '6px',
                          transition: 'transform 0.15s ease',
                          color: fav ? '#D4A847' : 'var(--muted)',
                          opacity: fav ? 1 : 0.5,
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.2)';
                          (e.currentTarget as HTMLButtonElement).style.opacity = '1';
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)';
                          (e.currentTarget as HTMLButtonElement).style.opacity = fav ? '1' : '0.5';
                        }}
                      >
                        {fav ? '⭐' : '☆'}
                      </button>

                      {/* Add */}
                      <button
                        onClick={() => handleAddMeal(meal)}
                        disabled={!selectedDay}
                        style={{
                          background: isAdded
                            ? 'var(--sage)'
                            : selectedDay
                            ? 'var(--forest)'
                            : 'var(--border)',
                          color: 'var(--white)',
                          border: 'none',
                          borderRadius: '8px',
                          padding: '6px 10px',
                          fontSize: '12px',
                          fontWeight: 600,
                          cursor: selectedDay ? 'pointer' : 'not-allowed',
                          transition: 'all 0.15s ease',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {isAdded ? '✓ Added' : selectedDay ? '+ Add' : 'Select day'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
