# Ledger — Finance Dashboard

A clean, interactive personal finance dashboard built with **React 18**, **Vite**, and **Tailwind CSS**.

## ✨ Features

### Dashboard Overview
- Summary cards: Total Balance, Income, Expenses with month-on-month trend indicators
- **Balance Trend** area chart — 30-day rolling balance
- **Monthly Overview** bar chart — Income vs Expenses for last 6 months
- **Spending Donut** — categorical breakdown with percentage labels
- Recent transactions list with quick "View all" navigation

### Transactions
- Full transaction list with **search**, **type filter**, **category filter**, and **date range** (1M / 3M / 6M / 1Y / All)
- **Sorting** by date, amount, or description (asc/desc toggle)
- **Export to CSV** — downloads filtered results
- **Add / Edit / Delete** transactions (Admin role only)
- Confirmation step before delete (click twice)
- Empty state handling with helpful message

### Insights
- Key metrics: Top category, Savings rate, Avg daily spend, Best savings month
- Month-on-month expense comparison with highlighted current month
- Horizontal progress bars for category breakdown
- **Radar chart** for visual spending shape
- 4 smart auto-generated text observations based on real data

### Role-Based UI
| Feature | Viewer | Admin |
|---|---|---|
| View dashboard | ✅ | ✅ |
| View transactions | ✅ | ✅ |
| Add transaction | ❌ | ✅ |
| Edit transaction | ❌ | ✅ |
| Delete transaction | ❌ | ✅ |
| Export CSV | ✅ | ✅ |

Switch roles via the **dropdown in the sidebar**. Role is persisted to `localStorage`.

### Other
- **Dark / Light mode** toggle — persists to `localStorage`
- **Data persistence** — all transactions saved to `localStorage`
- Responsive layout — sidebar collapses to mobile drawer on small screens
- Staggered entry animations on page load
- 80+ realistic mock transactions spanning 5 months (INR, India-themed)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
# Clone or unzip the project
cd finance-dashboard

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🏗 Project Structure

```
src/
├── components/
│   ├── ui/
│   │   └── StatCard.jsx          # Reusable metric card
│   ├── charts/
│   │   ├── BalanceTrendChart.jsx  # 30-day area chart
│   │   ├── MonthlyBarChart.jsx    # Income vs expense bars
│   │   └── SpendingDonutChart.jsx # Category pie chart
│   ├── dashboard/
│   │   ├── DashboardPage.jsx      # Overview page
│   │   └── RecentTransactions.jsx # Last 6 transactions
│   ├── transactions/
│   │   ├── TransactionsPage.jsx   # Full list + filters
│   │   └── TransactionModal.jsx   # Add/edit modal
│   ├── insights/
│   │   └── InsightsPage.jsx       # Analytics & observations
│   └── Sidebar.jsx                # Navigation + role switcher
├── context/
│   └── AppContext.jsx             # Global state (React Context)
├── data/
│   └── transactions.js            # Mock data + category definitions
├── utils/
│   └── index.js                   # Format, filter, aggregate helpers
├── App.jsx                        # Root layout
├── main.jsx                       # Entry point
└── index.css                      # Tailwind + custom CSS variables
```

---

## 🎨 Design Decisions

- **Aesthetic**: Editorial / refined — Playfair Display headlines, DM Sans body, JetBrains Mono for numbers
- **Color system**: CSS variables for seamless dark/light switching — gold accent (#d49628), jade green for income, ruby red for expenses
- **State management**: React Context + `useReducer`-style `useState` — lightweight and sufficient for this scale; easy to swap to Zustand/Redux
- **No backend**: All data lives in `localStorage`. The mock dataset covers 5 months of realistic transactions
- **Responsiveness**: Sidebar collapses to a slide-in drawer on mobile; charts use `ResponsiveContainer`; table rows reflow on small screens

---

## 🛠 Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 + CSS variables |
| Charts | Recharts 2 |
| Icons | Lucide React |
| Date utilities | date-fns 3 |
| State | React Context API |
| Persistence | localStorage |

---

## 📋 Evaluation Checklist

| Criterion | Implemented |
|---|---|
| Dashboard with summary cards | ✅ |
| Time-based visualization | ✅ Balance trend (30d) + Monthly bar (6m) |
| Categorical visualization | ✅ Donut chart + Radar chart |
| Transactions list with date/amount/category/type | ✅ |
| Search + filter + sort | ✅ |
| Role-based UI (Viewer / Admin) | ✅ |
| Insights section | ✅ 4 smart observations + metrics |
| State management | ✅ React Context |
| Responsive design | ✅ |
| Empty state handling | ✅ |
| Dark mode | ✅ |
| Data persistence | ✅ localStorage |
| Export functionality | ✅ CSV export |
| Animations | ✅ Staggered entry, hover transitions |
