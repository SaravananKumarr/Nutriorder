<div align="center">

<img src="https://img.shields.io/badge/NutriOrder-v1.0.0-4ade80?style=for-the-badge&labelColor=0f172a" alt="version"/>

# 🥗 NutriOrder

### Smart Food Ordering · Automated Nutrition Tracking · Goal-Based Meal Planning

[![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![SQLite](https://img.shields.io/badge/SQLite-better--sqlite3-003B57?style=flat-square&logo=sqlite&logoColor=white)](https://sqlite.org)
[![License](https://img.shields.io/badge/License-MIT-f59e0b?style=flat-square)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)

<br/>

> **NutriOrder** bridges the gap between food ordering and fitness — helping you hit your daily macros without ever leaving the menu.

<br/>

[🚀 Quick Start](#-quick-start) · [✨ Features](#-features) · [🏗️ Architecture](#%EF%B8%8F-architecture) · [📡 API Reference](#-api-reference) · [🤝 Contributing](#-contributing)

---

</div>

<br/>

## 📸 Preview

> ⚡ Live demo coming soon — run locally in under 2 minutes with the setup below.

<br/>

## ✨ Features

<table>
<tr>
<td width="50%">

### 🔐 Auth & Profiles
- Secure JWT-based registration & login
- Bcrypt password hashing (salt rounds: 12)
- Goal-based profiles: **Weight Loss**, **Muscle Gain**, **Maintenance**
- Personalized daily calorie & protein targets

</td>
<td width="50%">

### 🛒 Smart Ordering
- Full food menu with macro-nutrient breakdown
- Real-time cart: live calorie + protein totals
- Meal suggestions based on **remaining daily needs**
- Auto-order scheduler for high-protein breakfasts

</td>
</tr>
<tr>
<td width="50%">

### 📊 Nutrition Dashboard
- Daily intake progress bars (calories, protein, carbs, fat)
- Weekly intake charts powered by **Chart.js**
- Nutrition Calendar — historical meal logs
- Streak tracking & consistency insights

</td>
<td width="50%">

### ⚙️ Admin Panel
- Add / edit / delete food items
- Configure nutrition values per item
- View all user orders
- Role-based access control (production-ready stub)

</td>
</tr>
</table>

<br/>

## 🏗️ Architecture

```
nutriorder/
├── 📁 src/                        # React frontend
│   ├── components/
│   │   ├── auth/                  # Login, Register
│   │   ├── dashboard/             # NutritionDashboard, WeeklyChart
│   │   ├── menu/                  # FoodMenu, FoodCard, CartSidebar
│   │   ├── admin/                 # AdminPanel, FoodEditor
│   │   └── shared/                # Navbar, ProtectedRoute, Loader
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Menu.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Calendar.tsx
│   │   └── Settings.tsx
│   ├── context/                   # AuthContext, CartContext, NutritionContext
│   ├── hooks/                     # useNutrition, useCart, useAuth
│   ├── services/                  # api.ts (Axios client)
│   └── utils/                     # macroCalculator.ts, dateHelpers.ts
│
├── 📁 server.ts                   # Express backend + all API routes
├── 📁 database/
│   ├── schema.sql                 # Full SQLite schema
│   ├── seed.sql                   # Sample food items & users
│   └── nutriorder.sql             # MySQL-compatible export
│
├── nutriorder.db                  # Auto-generated SQLite DB
├── package.json
└── tsconfig.json
```

<br/>

## 🚀 Quick Start

### Prerequisites

| Tool | Version |
|------|---------|
| Node.js | `v18.0+` |
| npm | `v9.0+` |

### 1 · Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/nutriorder.git
cd nutriorder
npm install
```

### 2 · Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:

```env
# Server
PORT=3000
NODE_ENV=development

# Auth
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=12

# Database (SQLite — no setup needed)
DB_PATH=./nutriorder.db

# Optional: Switch to MySQL
# DB_TYPE=mysql
# DB_HOST=localhost
# DB_PORT=3306
# DB_NAME=nutriorder
# DB_USER=root
# DB_PASSWORD=yourpassword
```

### 3 · Start Development Server

```bash
npm run dev
```

> App live at **[http://localhost:3000](http://localhost:3000)**

The SQLite database is **auto-initialized** on first run — no migrations needed.

<br/>

## 🧪 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start full-stack dev server with hot reload |
| `npm run build` | Production build (frontend + backend) |
| `npm start` | Start production server |
| `npm test` | Run test suite (Jest + Supertest) |
| `npm run lint` | ESLint + Prettier check |
| `npm run db:seed` | Seed database with sample data |
| `npm run db:reset` | Drop and recreate database |

<br/>

## 📡 API Reference

All endpoints prefixed with `/api`. Authentication required unless marked **public**.

### Auth

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/auth/register` | Register new user | Public |
| `POST` | `/api/auth/login` | Login + receive JWT | Public |
| `POST` | `/api/auth/logout` | Invalidate token | ✅ |
| `GET` | `/api/auth/me` | Get current user profile | ✅ |

### Menu & Orders

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/foods` | List all food items | Public |
| `GET` | `/api/foods/:id` | Get food item details | Public |
| `POST` | `/api/orders` | Place a new order | ✅ |
| `GET` | `/api/orders/history` | User's order history | ✅ |

### Nutrition

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/nutrition/today` | Today's intake summary | ✅ |
| `GET` | `/api/nutrition/weekly` | Last 7 days of intake | ✅ |
| `GET` | `/api/nutrition/calendar` | Monthly nutrition log | ✅ |
| `PUT` | `/api/nutrition/goals` | Update daily targets | ✅ |

### Admin

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/admin/foods` | Create food item | ✅ Admin |
| `PUT` | `/api/admin/foods/:id` | Update food item | ✅ Admin |
| `DELETE` | `/api/admin/foods/:id` | Delete food item | ✅ Admin |

<br/>

## 🍽️ Nutrition Logic

NutriOrder calculates personalized targets using **Mifflin-St Jeor** and adjusts by goal:

```ts
// src/utils/macroCalculator.ts

const BMR = (10 * weightKg) + (6.25 * heightCm) - (5 * age) + (gender === 'male' ? 5 : -161);
const TDEE = BMR * activityMultiplier;

const targets = {
  'weight_loss':  { calories: TDEE * 0.80, protein: weightKg * 2.0 },
  'maintenance':  { calories: TDEE * 1.00, protein: weightKg * 1.6 },
  'muscle_gain':  { calories: TDEE * 1.10, protein: weightKg * 2.2 },
};
```

<br/>

## 🔒 Security

- Passwords hashed with **bcrypt** (12 salt rounds)
- Auth via **short-lived JWTs** (7-day expiry, configurable)
- Input validation on all endpoints via **express-validator**
- SQL injection protection via **parameterized queries** (better-sqlite3)
- Rate limiting on auth routes (`/api/auth/*`)
- CORS configured for known origins only

> ⚠️ **Admin access** is currently open to all authenticated users. For production, enable the role-check middleware in `server.ts` → `requireAdmin`.

<br/>

## 🗄️ Database Schema

```sql
-- Core tables (see /database/schema.sql for full DDL)

users          -- id, email, password_hash, name, goal, calories_target, protein_target
foods          -- id, name, description, calories, protein, carbs, fat, category, image_url
orders         -- id, user_id, total_calories, total_protein, created_at
order_items    -- id, order_id, food_id, quantity
nutrition_logs -- id, user_id, date, total_calories, total_protein, total_carbs, total_fat
settings       -- id, user_id, auto_order_enabled, auto_order_time, preferred_meal_type
```

<br/>

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

```bash
# 1. Fork the repository
# 2. Create your feature branch
git checkout -b feature/amazing-feature

# 3. Commit your changes (Conventional Commits)
git commit -m "feat: add meal recommendation engine"

# 4. Push to your fork
git push origin feature/amazing-feature

# 5. Open a Pull Request
```

Please read [CONTRIBUTING.md](CONTRIBUTING.md) and follow the [Code of Conduct](CODE_OF_CONDUCT.md).

<br/>

## 🛣️ Roadmap

- [ ] 🔔 Push notifications for meal reminders
- [ ] 📱 React Native mobile app
- [ ] 🤖 AI-powered meal plan generator
- [ ] 🏪 Multi-restaurant support
- [ ] 📦 Docker + docker-compose setup
- [ ] 🔑 OAuth 2.0 (Google / GitHub login)
- [ ] 💳 Stripe payment integration
- [ ] 🌍 i18n / localization support

<br/>

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.

<br/>

---

<div align="center">

Made with ❤️ and 🥦 · [Report a Bug](../../issues/new?template=bug_report.md) · [Request a Feature](../../issues/new?template=feature_request.md)

<br/>

⭐ **Star this repo** if NutriOrder helps you hit your goals!

</div>