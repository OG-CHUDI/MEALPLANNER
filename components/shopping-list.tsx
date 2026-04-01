'use client';

import { useMealPlanner } from '@/context/meal-planner-context';
import { INGREDIENT_CATEGORY_LABELS } from '@/lib/data';
import { IngredientCategory } from '@/lib/types';

export default function ShoppingList() {
  const { state, toggleShoppingList, toggleShoppingItem, removeShoppingItem, generateShoppingList } =
    useMealPlanner();
  const { isShoppingListOpen, shoppingList, weekPlan } = state;

  if (!isShoppingListOpen) return null;

  const totalMeals = weekPlan.reduce((acc, d) => acc + d.meals.length, 0);

  // Group items by category
  const grouped = shoppingList.reduce<Record<string, typeof shoppingList>>(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {}
  );

  const checkedCount = shoppingList.filter((i) => i.checked).length;
  const progress =
    shoppingList.length > 0
      ? Math.round((checkedCount / shoppingList.length) * 100)
      : 0;

  return (
    <div className="modal-overlay" onClick={toggleShoppingList}>
      <div
        className="modal-content"
        style={{ maxWidth: '520px' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '24px 24px 0',
            position: 'sticky',
            top: 0,
            background: 'var(--white)',
            zIndex: 1,
            borderRadius: '20px 20px 0 0',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '16px',
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: '24px',
                  fontWeight: 600,
                  color: 'var(--charcoal)',
                  letterSpacing: '-0.02em',
                  marginBottom: '4px',
                }}
              >
                Shopping List
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--muted)' }}>
                {shoppingList.length} item{shoppingList.length !== 1 ? 's' : ''} from {totalMeals} meal
                {totalMeals !== 1 ? 's' : ''}
              </p>
            </div>
            <button
              onClick={toggleShoppingList}
              className="btn btn-ghost"
              style={{ padding: '8px', borderRadius: '8px' }}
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

          {/* Progress bar */}
          {shoppingList.length > 0 && (
            <div style={{ marginBottom: '16px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '6px',
                }}
              >
                <span style={{ fontSize: '12px', color: 'var(--muted)' }}>
                  {checkedCount} of {shoppingList.length} checked
                </span>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: progress === 100 ? 'var(--sage)' : 'var(--forest)',
                  }}
                >
                  {progress}%
                </span>
              </div>
              <div
                style={{
                  height: '4px',
                  background: 'var(--cream-dark)',
                  borderRadius: '99px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${progress}%`,
                    background:
                      progress === 100 ? 'var(--sage)' : 'var(--forest)',
                    borderRadius: '99px',
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
            </div>
          )}

          {/* Divider */}
          <div style={{ borderBottom: '1px solid var(--border)' }} />
        </div>

        {/* List body */}
        <div style={{ padding: '16px 24px 24px' }}>
          {shoppingList.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '40px 0',
                color: 'var(--muted)',
              }}
            >
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>🛒</div>
              <p
                style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: '18px',
                  color: 'var(--charcoal)',
                  marginBottom: '6px',
                }}
              >
                No items yet
              </p>
              <p style={{ fontSize: '14px', marginBottom: '20px' }}>
                Add meals to your week first, then regenerate the list.
              </p>
              <button
                onClick={toggleShoppingList}
                className="btn btn-primary"
              >
                Back to Planner
              </button>
            </div>
          ) : (
            <div>
              {/* All done banner */}
              {progress === 100 && (
                <div
                  style={{
                    background: '#D1FAE5',
                    color: '#065F46',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: 600,
                    textAlign: 'center',
                    marginBottom: '16px',
                    animation: 'fadeIn 0.3s ease',
                  }}
                >
                  🎉 All done! Happy shopping!
                </div>
              )}

              {Object.entries(grouped).map(([category, items]) => (
                <div key={category} style={{ marginBottom: '20px' }}>
                  {/* Category header */}
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      letterSpacing: '0.07em',
                      textTransform: 'uppercase',
                      color: 'var(--muted)',
                      marginBottom: '8px',
                      paddingBottom: '6px',
                      borderBottom: '1px solid var(--cream-dark)',
                    }}
                  >
                    {INGREDIENT_CATEGORY_LABELS[category] || category}
                  </div>

                  {/* Items */}
                  <div
                    style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
                  >
                    {items.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          background: item.checked
                            ? 'var(--cream)'
                            : 'transparent',
                          transition: 'all 0.15s ease',
                          cursor: 'pointer',
                        }}
                        onClick={() => toggleShoppingItem(item.id)}
                        onMouseEnter={(e) => {
                          if (!item.checked)
                            e.currentTarget.style.background =
                              'var(--cream)';
                        }}
                        onMouseLeave={(e) => {
                          if (!item.checked)
                            e.currentTarget.style.background = 'transparent';
                        }}
                      >
                        {/* Checkbox */}
                        <div
                          style={{
                            width: '18px',
                            height: '18px',
                            borderRadius: '5px',
                            border: item.checked
                              ? 'none'
                              : '1.5px solid var(--border)',
                            background: item.checked
                              ? 'var(--forest)'
                              : 'transparent',
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.15s ease',
                          }}
                        >
                          {item.checked && (
                            <svg
                              width="10"
                              height="8"
                              viewBox="0 0 10 8"
                              fill="none"
                            >
                              <path
                                d="M1 4L3.5 6.5L9 1"
                                stroke="white"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </div>

                        {/* Item name */}
                        <span
                          style={{
                            flex: 1,
                            fontSize: '14px',
                            color: item.checked
                              ? 'var(--muted)'
                              : 'var(--charcoal)',
                            textDecoration: item.checked
                              ? 'line-through'
                              : 'none',
                            transition: 'all 0.15s ease',
                          }}
                        >
                          {item.name}
                        </span>

                        {/* Quantity */}
                        {item.quantity && (
                          <span
                            style={{
                              fontSize: '12px',
                              color: 'var(--muted)',
                              fontWeight: 500,
                            }}
                          >
                            {item.quantity}
                          </span>
                        )}

                        {/* Remove */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeShoppingItem(item.id);
                          }}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--border)',
                            cursor: 'pointer',
                            fontSize: '14px',
                            padding: '2px',
                            display: 'flex',
                            alignItems: 'center',
                            transition: 'color 0.15s',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = 'var(--terracotta)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = 'var(--border)';
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Regenerate */}
              <div
                style={{
                  borderTop: '1px solid var(--border)',
                  paddingTop: '16px',
                  marginTop: '8px',
                  display: 'flex',
                  gap: '8px',
                }}
              >
                <button
                  onClick={generateShoppingList}
                  className="btn btn-secondary"
                  style={{ flex: 1, fontSize: '13px', justifyContent: 'center' }}
                >
                  🔄 Regenerate
                </button>
                <button
                  onClick={toggleShoppingList}
                  className="btn btn-primary"
                  style={{ flex: 1, fontSize: '13px', justifyContent: 'center' }}
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
