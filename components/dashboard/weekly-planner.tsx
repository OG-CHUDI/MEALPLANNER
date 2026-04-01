'use client';

import { useState } from 'react';
import { useMealPlanner } from '@/context/meal-planner-context';
import { DAYS_OF_WEEK, DAY_LABELS } from '@/lib/data';
import { DayOfWeek, PlannedMeal, MealType } from '@/lib/types';

const MEAL_TYPE_COLORS: Record<MealType, { bg: string; text: string; dot: string }> = {
  breakfast: { bg: '#FEF3C7', text: '#92400E', dot: '#F59E0B' },
  lunch: { bg: '#D1FAE5', text: '#065F46', dot: '#10B981' },
  dinner: { bg: '#EDE9FE', text: '#4C1D95', dot: '#8B5CF6' },
  snack: { bg: '#FCE7F3', text: '#831843', dot: '#EC4899' },
};

function MealCard({
  meal,
  day,
  onRemove,
  onEdit,
}: {
  meal: PlannedMeal;
  day: DayOfWeek;
  onRemove: () => void;
  onEdit: (newName: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [editVal, setEditVal] = useState(meal.name);
  const colors = MEAL_TYPE_COLORS[meal.type];

  const handleSave = () => {
    if (editVal.trim()) onEdit(editVal.trim());
    setEditing(false);
  };

  return (
    <div
      className="meal-card"
      style={{
        background: colors.bg,
        border: `1px solid ${colors.dot}30`,
        borderRadius: '8px',
        padding: '8px 10px',
        position: 'relative',
      }}
    >
      {editing ? (
        <div style={{ display: 'flex', gap: '4px' }}>
          <input
            autoFocus
            value={editVal}
            onChange={(e) => setEditVal(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave();
              if (e.key === 'Escape') {
                setEditVal(meal.name);
                setEditing(false);
              }
            }}
            style={{
              flex: 1,
              background: 'rgba(255,255,255,0.8)',
              border: '1px solid rgba(0,0,0,0.1)',
              borderRadius: '5px',
              padding: '3px 6px',
              fontSize: '11px',
              fontWeight: 500,
              color: colors.text,
              outline: 'none',
              minWidth: 0,
            }}
          />
          <button
            onClick={handleSave}
            style={{
              background: 'rgba(255,255,255,0.6)',
              border: 'none',
              borderRadius: '5px',
              padding: '3px 6px',
              cursor: 'pointer',
              fontSize: '11px',
              color: colors.text,
              fontWeight: 700,
            }}
          >
            ✓
          </button>
        </div>
      ) : (
        <>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '4px',
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  marginBottom: '2px',
                }}
              >
                <span style={{ fontSize: '13px' }}>{meal.emoji}</span>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: colors.text,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {meal.name}
                </span>
              </div>
              <span
                style={{
                  fontSize: '9px',
                  fontWeight: 600,
                  color: colors.dot,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {meal.type}
              </span>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '2px', flexShrink: 0 }}>
              <button
                onClick={() => setEditing(true)}
                title="Edit meal name"
                style={{
                  background: 'rgba(255,255,255,0.5)',
                  border: 'none',
                  borderRadius: '4px',
                  width: '20px',
                  height: '20px',
                  cursor: 'pointer',
                  fontSize: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: colors.text,
                  opacity: 0.7,
                  transition: 'opacity 0.15s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.7')}
              >
                ✎
              </button>
              <button
                onClick={onRemove}
                title="Remove meal"
                style={{
                  background: 'rgba(255,255,255,0.5)',
                  border: 'none',
                  borderRadius: '4px',
                  width: '20px',
                  height: '20px',
                  cursor: 'pointer',
                  fontSize: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: colors.text,
                  opacity: 0.7,
                  transition: 'opacity 0.15s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.7')}
              >
                ✕
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function CustomMealInput({ day }: { day: DayOfWeek }) {
  const { addCustomMeal } = useMealPlanner();
  const [value, setValue] = useState('');
  const [type, setType] = useState<MealType>('dinner');
  const [adding, setAdding] = useState(false);

  const handleAdd = () => {
    if (!value.trim()) return;
    addCustomMeal(day, value.trim(), type);
    setValue('');
    setAdding(false);
  };

  if (!adding) {
    return (
      <button
        onClick={() => setAdding(true)}
        style={{
          width: '100%',
          padding: '8px',
          border: '1.5px dashed var(--border)',
          borderRadius: '8px',
          background: 'transparent',
          color: 'var(--muted)',
          fontSize: '11px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '4px',
          transition: 'all 0.15s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--forest)';
          e.currentTarget.style.color = 'var(--forest)';
          e.currentTarget.style.background = 'rgba(30,58,47,0.03)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'var(--border)';
          e.currentTarget.style.color = 'var(--muted)';
          e.currentTarget.style.background = 'transparent';
        }}
      >
        <span style={{ fontSize: '13px' }}>+</span>
        <span>Custom meal</span>
      </button>
    );
  }

  return (
    <div
      style={{
        background: 'var(--cream)',
        border: '1px solid var(--border)',
        borderRadius: '8px',
        padding: '8px',
        animation: 'scaleIn 0.2s ease',
      }}
    >
      <input
        autoFocus
        className="input"
        placeholder="Meal name..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleAdd();
          if (e.key === 'Escape') setAdding(false);
        }}
        style={{ fontSize: '12px', padding: '7px 10px', marginBottom: '6px' }}
      />
      <div style={{ display: 'flex', gap: '4px' }}>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as MealType)}
          style={{
            flex: 1,
            fontSize: '11px',
            padding: '5px 8px',
            border: '1px solid var(--border)',
            borderRadius: '6px',
            background: 'var(--white)',
            color: 'var(--charcoal)',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
          <option value="snack">Snack</option>
        </select>
        <button
          onClick={handleAdd}
          disabled={!value.trim()}
          style={{
            background: value.trim() ? 'var(--forest)' : 'var(--border)',
            color: 'var(--white)',
            border: 'none',
            borderRadius: '6px',
            padding: '5px 10px',
            fontSize: '11px',
            fontWeight: 600,
            cursor: value.trim() ? 'pointer' : 'not-allowed',
            transition: 'background 0.15s',
          }}
        >
          Add
        </button>
        <button
          onClick={() => setAdding(false)}
          className="btn btn-ghost"
          style={{ padding: '5px 8px', fontSize: '11px', borderRadius: '6px' }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default function WeeklyPlanner() {
  const { state, removeMeal, editMeal, setSelectedDay } = useMealPlanner();
  const { weekPlan, selectedDay } = state;

  const today = new Date()
    .toLocaleDateString('en-US', { weekday: 'long' })
    .toLowerCase() as DayOfWeek;

  const totalMeals = weekPlan.reduce((acc, d) => acc + d.meals.length, 0);

  return (
    <div
      style={{
        flex: 1,
        overflowX: 'auto',
        overflowY: 'auto',
        padding: '20px',
        minWidth: 0,
      }}
    >
      {/* Planner header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: 'Fraunces, serif',
              fontSize: '24px',
              fontWeight: 600,
              color: 'var(--charcoal)',
              letterSpacing: '-0.02em',
            }}
          >
            Weekly Planner
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '2px' }}>
            {totalMeals === 0
              ? 'Start adding meals to your week'
              : `${totalMeals} meal${totalMeals !== 1 ? 's' : ''} planned this week`}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          {totalMeals > 0 && (
            <button
              className="btn btn-ghost"
              style={{ fontSize: '12px', padding: '8px 12px' }}
              onClick={() => {
                if (confirm('Clear all meals for this week?')) {
                  // Call clearWeek from context — accessed via the hook
                  document.dispatchEvent(new CustomEvent('clearWeek'));
                }
              }}
            >
              🗑 Clear week
            </button>
          )}
        </div>
      </div>

      {/* Day columns */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, minmax(130px, 1fr))',
          gap: '10px',
          minWidth: '920px',
        }}
      >
        {weekPlan.map((dayPlan) => {
          const isToday = dayPlan.day === today;
          const isSelected = dayPlan.day === selectedDay;

          return (
            <div
              key={dayPlan.day}
              className="day-column"
              style={{
                background: isSelected
                  ? 'rgba(30,58,47,0.04)'
                  : 'transparent',
                border: isSelected
                  ? '1.5px solid var(--sage)'
                  : '1.5px solid transparent',
                borderRadius: '12px',
                transition: 'all 0.2s ease',
              }}
            >
              {/* Day header */}
              <div
                onClick={() =>
                  setSelectedDay(
                    isSelected ? null : dayPlan.day
                  )
                }
                className="day-header"
                style={{
                  padding: '10px 10px 8px',
                  borderRadius: '10px 10px 0 0',
                  cursor: 'pointer',
                  background: isToday
                    ? 'var(--forest)'
                    : isSelected
                    ? 'var(--sage-light)'
                    : 'var(--cream-dark)',
                  transition: 'all 0.2s ease',
                  textAlign: 'center',
                  marginBottom: '8px',
                }}
              >
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: isToday
                      ? 'rgba(255,255,255,0.7)'
                      : 'var(--muted)',
                  }}
                >
                  {DAY_LABELS[dayPlan.day]}
                </div>
                {isToday && (
                  <div
                    style={{
                      fontSize: '9px',
                      fontWeight: 600,
                      color: 'rgba(255,255,255,0.6)',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      marginTop: '1px',
                    }}
                  >
                    Today
                  </div>
                )}
              </div>

              {/* Meals */}
              <div
                style={{
                  padding: '0 8px 10px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  minHeight: '120px',
                }}
              >
                {dayPlan.meals.length === 0 && (
                  <div
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '20px 8px',
                      color: 'var(--border)',
                      fontSize: '12px',
                      textAlign: 'center',
                      lineHeight: 1.5,
                    }}
                  >
                    <span>
                      Click header to add meals
                    </span>
                  </div>
                )}

                {dayPlan.meals.map((meal) => (
                  <MealCard
                    key={meal.id}
                    meal={meal}
                    day={dayPlan.day}
                    onRemove={() => removeMeal(dayPlan.day, meal.id)}
                    onEdit={(name) => editMeal(dayPlan.day, meal.id, name)}
                  />
                ))}

                {/* Custom meal input */}
                <CustomMealInput day={dayPlan.day} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
