# 📊 Premium Finance Dashboard UI

An interactive, responsive, and aesthetically pleasing Finance Dashboard built with **React**, **TypeScript**, **Tailwind CSS**, and **Zustand**. Designed for the **Intern Role Assignment**, this project showcases modern UI/UX practices, role-based access control, and smart financial insights.

---

## 🚀 Quick Setup

### 1. Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**

### 2. Installation
Navigate to the project directory:
```bash
cd app
```
Install dependencies:
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```
Open your browser to `http://localhost:5173` to view the dashboard!

---

## 🎨 Overview of Approach

This dashboard was built with a **"Premium First"** philosophy. Instead of standard "AI-generated" looks, it uses a:
- **Sophisticated Palette**: Deep Navy backgrounds (`slate-950`) with vibrant accents (Indigo, Emerald, Rose) to create clear visual hierarchy.
- **Micro-Interactions**: Animated count-up numbers for balances, 3D tilt effects on summary cards, and smooth CSS transitions throughout.
- **Glassmorphism**: Sidebar and Header use backdrop-blur effects to maintain depth and modern aesthetics.

### Tech Stack
- **Framework**: React 18 + Vite (for speed)
- **State Management**: **Zustand** + Persistence (Persistent storage via `localStorage`).
- **Styling**: Tailwind CSS + ShadcnUI (for accessible components).
- **Charts**: Recharts (for dynamic, responsive visualizations).
- **Icons**: Lucide React.

---

## ✨ Key Features

### 1. Dashboard Overview
- **Summary Cards**: Real-time tracking of Total Balance, Income, and Expenses.
- **Analytics Tabs**:
    - **Trend**: Interactive Area Chart for balance history.
    - **Structure**: Doughnut Chart for categorical expense breakdown.
    - **Cash Flow**: Bar Chart comparing monthly income vs. expenses.

### 2. Smart Insights
- **Highest Spending**: Detects and highlights your top expense category.
- **Monthly Comparison**: Calculates percentage change in spending month-over-month.
- **Savings Goal Tracker**: Animated progress bar for financial targets with celebration states.
- **Financial Tips**: Dynamic advice based on spending habits (e.g., 50/30/20 rule).

### 3. Transactions Management
- **Full CRUD**: Admins can Add, Edit, and Delete transactions.
- **Advanced Filtering**: Filter by Type (Income/Expense), Category, or Date Range (Today, Week, Month, etc.).
- **Real-time Search**: Search through titles or categories instantly.
- **Export**: One-click **Export to CSV** for data portability.

### 4. Role-Based UI (RBAC)
- **Viewer Role**: Read-only access to all charts and data.
- **Admin Role**: Unlocks data entry and modification tools.
- (Switch roles via the dropdown in the top header).

### 5. UI/UX Enhancements
- **Dark & Light Mode**: Seamlessly toggle between themes or follow system preferences.
- **Persistent State**: Your transactions and settings remain saved even after closing the browser.
- **Fully Responsive**: Optimised for Desktop, Tablet, and Mobile.

---

## 🛠️ Project Structure
```bash
src/
├── components/
│   ├── dashboard/    # Cards and Charts
│   ├── insights/     # Smart Analytics components
│   ├── layout/       # Sidebar and Header
│   ├── transactions/ # Table and Forms
│   └── ui/           # Reusable UI primitives
├── lib/              # Mock data & styling utilities
├── store/            # Zustand global state (useFinanceStore)
└── types/            # TypeScript interfaces
```

---

*Built for demonstrate frontend engineering skills for the Intern Role.*
