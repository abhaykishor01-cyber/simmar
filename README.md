# RestroPulse OS — Smart Restaurant Operating System

> **VibeAthon 6.0 Hackathon Submission • Platinum + Bonus Tier**

**RestroPulse OS** is a full-stack, production-quality Smart Restaurant Operating System designed to connect customers, floor staff, kitchen line, inventory, billing, analytics, and AI intelligence into a single real-time operational loop.

---

## 🚀 Hackathon Tier Achievements

- **🥉 Bronze & 🥈 Silver**:
  - Full-Stack Role-based Authentication (Email + Password, Verification OTP, Google OAuth simulation).
  - Modern Hospitality Mobile Customer Application (Digital Menu, Dietary Filters, Smart Pairings, Instant Table Ordering).
  - Digital Table Reservations & Real-time Queue Management with position tracking.
  - Digital Receipt Generation & Simulated Payment Processing (UPI QR / Credit Card).

- **🥇 Gold**:
  - Kitchen Display System (KDS) with live elapsed timers, priority indicators, and delay warnings.
  - Floor Plan Table Allocation & Capacity Fitting Algorithm.
  - Recipe Ingredient Mapping & Automatic Inventory Consumption upon order prep.
  - 30-Day Sales & Kitchen Efficiency Analytics.

- **💎 Platinum**:
  - Server-Side Gemini 3.6 AI Restaurant Copilot & Operational Insights.
  - Predictive Stockout Engine & Critical Ingredient Depletion Countdown.
  - Demand Peak Hour Forecasting.
  - Smart Operational Alert Center with action triggers.

- **✨ Bonus Innovations**:
  - **Restaurant Health Score (87/100)** broken down into 6 operational pillars.
  - **Live Operational Digital Twin** (Floor map + Kitchen load + Inventory buffer).
  - **"What Needs Your Attention?"** Actionable Management Panel.
  - **1-Click Activity Simulation Engine** (Simulates customer order -> kitchen prep -> inventory depletion -> stock alert -> AI warning in 5 seconds).

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide React Icons
- **Charts & Visualizations**: Recharts
- **Backend & API**: Express.js, TypeScript (`tsx` runner), esbuild for CommonJS production bundling
- **AI Intelligence**: Google Gemini API (`@google/genai` SDK with `gemini-3.6-flash` and deterministic rule fallback)
- **Port**: Binds to `0.0.0.0:3000` behind Nginx reverse proxy

---

## ⚡ Quick Demo Guide for Hackathon Judges

1. **Quick Role Switcher (Header)**:
   - Click **Role** in the top navigation bar to instantly switch perspectives between:
     - 🟢 **Customer Experience** (Digital menu, reservations, queue, mobile ordering)
     - 🔵 **Waiter POS** (Floor map, table status controls, POS order creation)
     - 🟡 **Kitchen KDS** (Live line tickets, elapsed prep timers, stock deduction)
     - 🟣 **Manager / Owner Command** (Analytics, inventory, health score, AI Copilot)

2. **Simulate Live Activity**:
   - Click the **"Simulate Restaurant Activity"** button in the header bar.
   - Watch the full connected loop execute live:
     - Customer order created → Kitchen KDS receives order → Kitchen prepares food → Inventory automatically deducts stock → Chicken stock drops to critical → Operational Alert fires → Gemini AI Copilot recommends restock action!

3. **Try Gemini AI Copilot**:
   - Navigate to Manager Command → **Gemini AI Copilot** in the sidebar.
   - Click any preset query like *"What ingredients will run out?"* or *"Why is revenue lower today?"*.

---

## 📦 Build & Deployment Commands

```bash
# Development Mode (Starts Express + Vite on port 3000)
npm run dev

# Production Build (Bundles server.ts to dist/server.cjs via esbuild)
npm run build

# Production Start
npm run start
```
