# 🥗 MealPlanner

A clean, fast weekly meal planning web app — no backend, no auth, no fluff.

Plan your meals for the week, save your favourites, and generate a shopping list in minutes.

---

## ✨ Features

- **Weekly Planner** — Mon → Sun layout with add / edit / remove meals
- **Meal Suggestions Panel** — Slide-in panel with 16+ predefined meals, search, and type filters
- **Favourites** — Star meals to save them in your personal library
- **Custom Meals** — Add any meal by typing it directly into any day
- **Shopping List** — Auto-generated, categorised grocery list with checkbox interactions
- **Auto-saved** — State persists via `localStorage`; your plan survives page refreshes

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Install & run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

### Build for production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
mealplanner/
├── app/
│   ├── layout.tsx          # Root layout + providers
│   ├── page.tsx            # Landing page
│   ├── globals.css         # Global styles + CSS variables
│   └── dashboard/
│       └── page.tsx        # Main planner dashboard
├── components/
│   ├── landing/
│   │   ├── header.tsx
│   │   ├── hero.tsx
│   │   ├── features.tsx
│   │   ├── how-it-works.tsx
│   │   └── footer.tsx
│   ├── dashboard/
│   │   ├── weekly-planner.tsx   # Core planner grid
│   │   └── meal-suggestions.tsx # Side panel
│   └── shopping-list.tsx        # Shopping list modal
├── context/
│   └── meal-planner-context.tsx # Global state (useReducer + localStorage)
└── lib/
    ├── types.ts            # TypeScript interfaces
    └── data.ts             # Predefined meals + constants
```

---

## 🛠 Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **CSS Custom Properties** (design tokens, no component library)
- **nanoid** (unique IDs)
- **localStorage** (persistence)

---

## 🔧 Troubleshooting

If you hit build issues:

```bash
rm -rf .next node_modules/.cache && npm run dev
```

---

## 📋 PRD Compliance

All features are scoped to the MVP defined in the PRD:

- ✅ Weekly planner dashboard (Mon → Sun)
- ✅ Meal suggestions with search + filter
- ✅ Favourites (embedded in suggestions panel)
- ✅ Custom meal entry
- ✅ Shopping list generator (categorised + checkboxes)
- ✅ Empty states throughout
- ✅ No auth, no backend, no database
- ✅ localStorage persistence

---

Built with ❤️ — fast, focused, and minimal.
