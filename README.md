# NutriOrder – Smart Food Ordering and Nutrition Tracker

NutriOrder is a comprehensive full-stack application that combines online food ordering with automated calorie and protein tracking. It's designed to help fitness enthusiasts reach their goals (Weight Loss, Muscle Gain, or Maintenance) by providing data-driven meal suggestions and seamless nutrition logging.

## Features

- **User Authentication**: Secure register, login, and logout.
- **Goal-Based Profiles**: Personalized nutrition targets based on fitness goals.
- **Food Menu**: Browse nutritious meals with detailed macro-nutrient information.
- **Smart Cart**: Real-time calculation of order calories and protein.
- **Nutrition Dashboard**: Daily progress tracking and weekly intake charts.
- **Meal Suggestions**: Personalized recommendations based on remaining daily needs.
- **Nutrition Calendar**: Historical view of meals and nutrition logs.
- **Auto-Order Settings**: Schedule high-protein breakfasts.
- **Admin Panel**: Manage food items and nutrition values.

## Technology Stack

- **Frontend**: React.js, Tailwind CSS, Lucide React, Framer Motion, Chart.js
- **Backend**: Node.js, Express.js
- **Database**: SQLite (via better-sqlite3) for easy local setup (SQL schema included)
- **Authentication**: JWT (JSON Web Tokens) & Bcrypt password hashing

## Installation & Setup

### 1. Prerequisites
- Node.js (v18 or higher)
- npm

### 2. Clone and Install
```bash
# Install dependencies
npm install
```

### 3. Database Setup
The application uses SQLite, which requires no separate server installation. The database will be automatically initialized when you start the server.
If you wish to use MySQL, a `database/nutriorder.sql` file is provided for reference.

### 4. Run the Application
```bash
# Start the full-stack development server
npm run dev
```
The application will be available at `http://localhost:3000`.

## Project Structure

- `/src`: React frontend components and pages.
- `/server.ts`: Express backend server and API routes.
- `/database`: SQL schema and seed data.
- `/nutriorder.db`: SQLite database file (generated on first run).

## Admin Access
Currently, any authenticated user can access `/admin`. In a production environment, you would add role-based access control.
