# KoboWise — Smart Budgeting for Daily Expenses

A responsive, single-page expense dashboard built for Nigerian users to track daily spending in Naira (₦). Zero dependencies, instant updates, and a clean dashboard interface.

---

## Features

### Core Functionality
- **Add Expenses** — Enter an expense name (e.g. _Bus fare to Ikeja_) and amount in Naira via a dedicated form card.
- **Live Dashboard Stats** — Three stat cards display Total Expenses, Items Recorded, and Highest Expense — all recalculated on every add/remove.
- **Remove Individual Items** — Each expense row includes a Remove button that deletes the entry and updates every stat.
- **Form Validation** — Blocks empty submissions, non-numeric values, and zero/negative amounts with inline error messaging.
- **Keyboard Flow** — Press Enter to advance from name → amount → submit for rapid data entry.
- **Empty State** — A clean placeholder is shown when no expenses have been added yet.

### Dashboard UI
- **Fixed Top Navigation** — Brand logo, app title, tagline, and user avatar with name.
- **Welcome Greeting** — Personalized welcome message in the page header.
- **Stats Overview** — Three interactive stat cards with SVG icons and hover-lift effects.
- **Two-Column Content Grid** — Form card (left) and expense list card (right) on desktop; stacks on tablet and mobile.
- **Expense Rows** — Each row includes a green status dot, expense name, numbered meta, formatted Naira amount, and a Remove button.
- **Row Animations** — New items fade and slide in on addition.

### Responsive Breakpoints
| Breakpoint | Layout Behaviour |
|---|---|
| ≥ 901px | Full dashboard: 3-column stats, 2-column content grid |
| 641px – 900px | Stacked content grid, reduced stat value sizing |
| ≤ 640px | Single-column stats, compact navbar (user text & tagline hidden, icon only) |
| ≤ 400px | Expense rows wrap, status dot hidden |

---

## Tech Stack

| Technology | Role |
|---|---|
| **HTML5** | Semantic document structure with ARIA labels |
| **CSS3** | Flexbox, CSS Grid, custom properties, keyframe animations, responsive media queries |
| **JavaScript (ES6)** | Immutable state array, pure functions, event delegation, dynamic DOM rendering |

No frameworks, no build tools, no external dependencies.

---

## Colour Palette

| Role | Hex | Sample |
|---|---|---|
| Headers & Branding | `#0B4F35` | Deep Emerald Green |
| Primary Actions | `#10B981` | Mint |
| Page Background | `#F3F4F6` | Cool Grey |
| Card Background | `#FFFFFF` | White |
| Body Text | `#1F2937` | Dark Charcoal |
| Muted Text | `#6B7280` / `#9CA3AF` | Grey scale |
| Destructive / Error | `#EF4444` | Accent Red |
| Accent (Highest stat) | `#D97706` | Amber |

---

## Project Structure

```
kobowise/
├── index.html       # HTML markup with semantic structure
├── styles.css       # All layout, component & responsive styling
├── app.js           # State management, render loop, event handlers
└── README.md        # Project documentation
```

### File Breakdown

**`index.html`**
- Fixed `<nav>` with brand identity and user section
- `<main>` container with page header, stats grid, and content grid
- Two `<section>` cards: expense form and expense list with empty state
- Footer with assessment credit

**`styles.css`**
- Reset and base typography
- Navbar (fixed, emerald background, flex layout)
- Stats grid (3-column, card-based with icon backgrounds)
- Content grid (380px form + flexible list on desktop)
- Card components, form inputs, button, expense rows, empty state
- `fadeSlideIn` keyframe animation on expense items
- Four media query breakpoints covering 400px to 900px

**`app.js`**
- `state` object holding the expenses array
- Helper functions: `calculateTotal()`, `calculateHighest()`, `getItemWord()`
- Naira formatter using `toLocaleString('en-US')` with the ₦ symbol
- `render()` — clears and rebuilds stats, badge, and expense list from state
- `addExpense()` — validates input, pushes to state, calls render
- `removeExpense(index)` — splices from state, calls render
- Keyboard event listeners for Enter-to-advance flow

---

## How to Run Locally

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/kobowise.git
   cd kobowise
   ```

2. **Open in browser**

   Double-click `index.html` or open it from your browser's _File > Open_ menu.

   > No server, build step, or package manager required — the app runs entirely client-side.

3. **Start tracking**

   Type an expense name, enter the amount in Naira, and click **Add Expense** (or press Enter twice).

---

## About This Project

Built as part of the **Dev and Design HQ Bootcamp — Week 1 Assessment**.

This project demonstrates:
- Semantic HTML5 and accessible markup
- Modern CSS layout techniques (Grid, Flexbox, responsive breakpoints)
- Clean vanilla JavaScript state management with immutable render cycles
- Mobile-first responsive design without external libraries

---

<div align="center">
  <sub>Built for the Dev and Design HQ Bootcamp</sub>
</div>
