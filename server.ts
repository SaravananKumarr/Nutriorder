import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'nutriorder-secret-key';

// Database setup
const dbPath = path.resolve('nutriorder.db');
const db = new Database(dbPath);

// Initialize database with schema
const schema = fs.readFileSync(path.resolve('database/nutriorder.sql'), 'utf8');
db.exec(schema);

app.use(express.json());

// --- Auth Routes ---

app.post('/api/auth/register', (req, res) => {
  const { name, email, password, age, weight, height, goal } = req.body;
  try {
    const hashedPassword = bcrypt.hashSync(password, 10);
    const stmt = db.prepare('INSERT INTO Users (name, email, password, age, weight, height, fitness_goal) VALUES (?, ?, ?, ?, ?, ?, ?)');
    const result = stmt.run(name, email, hashedPassword, age, weight, height, goal);
    const userId = result.lastInsertRowid;
    
    const token = jwt.sign({ id: userId, email }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, user: { id: userId, name, email, goal } });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user: any = db.prepare('SELECT * FROM Users WHERE email = ?').get(email);
  
  if (user && bcrypt.compareSync(password, user.password)) {
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, goal: user.fitness_goal } });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// --- Food Routes ---

app.get('/api/food', (req, res) => {
  const foods = db.prepare('SELECT * FROM Food_Items').all();
  res.json(foods);
});

app.post('/api/admin/food', (req, res) => {
  const { name, calories, protein, carbs, fat, price, image_url } = req.body;
  const stmt = db.prepare('INSERT INTO Food_Items (name, calories, protein, carbs, fat, price, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)');
  const result = stmt.run(name, calories, protein, carbs, fat, price, image_url);
  res.json({ id: result.lastInsertRowid });
});

app.delete('/api/admin/food/:id', (req, res) => {
  db.prepare('DELETE FROM Food_Items WHERE food_id = ?').run(req.params.id);
  res.json({ success: true });
});

// --- Order Routes ---

app.post('/api/orders', (req, res) => {
  const { userId, items, totalCalories, totalProtein, totalPrice } = req.body;
  
  const transaction = db.transaction(() => {
    const orderStmt = db.prepare('INSERT INTO Orders (user_id, total_calories, total_protein, total_price) VALUES (?, ?, ?, ?)');
    const orderResult = orderStmt.run(userId, totalCalories, totalProtein, totalPrice);
    const orderId = orderResult.lastInsertRowid;

    const itemStmt = db.prepare('INSERT INTO Order_Items (order_id, food_id, quantity) VALUES (?, ?, ?)');
    for (const item of items) {
      itemStmt.run(orderId, item.food_id, item.quantity);
    }

    // Update Nutrition Log
    const today = new Date().toISOString().split('T')[0];
    const existingLog: any = db.prepare('SELECT * FROM Nutrition_Log WHERE user_id = ? AND date = ?').get(userId, today);
    
    if (existingLog) {
      db.prepare('UPDATE Nutrition_Log SET calories_consumed = calories_consumed + ?, protein_consumed = protein_consumed + ? WHERE log_id = ?')
        .run(totalCalories, totalProtein, existingLog.log_id);
    } else {
      db.prepare('INSERT INTO Nutrition_Log (user_id, date, calories_consumed, protein_consumed) VALUES (?, ?, ?, ?)')
        .run(userId, today, totalCalories, totalProtein);
    }

    return orderId;
  });

  try {
    const orderId = transaction();
    res.json({ orderId });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/orders/:userId', (req, res) => {
  const orders = db.prepare(`
    SELECT o.*, GROUP_CONCAT(fi.name) as item_names 
    FROM Orders o 
    JOIN Order_Items oi ON o.order_id = oi.order_id 
    JOIN Food_Items fi ON oi.food_id = fi.food_id 
    WHERE o.user_id = ? 
    GROUP BY o.order_id 
    ORDER BY o.order_date DESC
  `).all(req.params.userId);
  res.json(orders);
});

// --- Nutrition Routes ---

app.get('/api/nutrition/daily/:userId', (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const log = db.prepare('SELECT * FROM Nutrition_Log WHERE user_id = ? AND date = ?').get(req.params.userId, today);
  res.json(log || { calories_consumed: 0, protein_consumed: 0 });
});

app.get('/api/nutrition/weekly/:userId', (req, res) => {
  const logs = db.prepare(`
    SELECT date, calories_consumed, protein_consumed 
    FROM Nutrition_Log 
    WHERE user_id = ? AND date >= date('now', '-7 days')
    ORDER BY date ASC
  `).all(req.params.userId);
  res.json(logs);
});

app.get('/api/nutrition/calendar/:userId', (req, res) => {
  const logs = db.prepare(`
    SELECT nl.*, GROUP_CONCAT(fi.name) as meals
    FROM Nutrition_Log nl
    LEFT JOIN Orders o ON nl.user_id = o.user_id AND date(o.order_date) = nl.date
    LEFT JOIN Order_Items oi ON o.order_id = oi.order_id
    LEFT JOIN Food_Items fi ON oi.food_id = fi.food_id
    WHERE nl.user_id = ?
    GROUP BY nl.date
    ORDER BY nl.date DESC
  `).all(req.params.userId);
  res.json(logs);
});

// --- Auto Order Settings ---

app.get('/api/settings/auto-order/:userId', (req, res) => {
  const settings = db.prepare('SELECT * FROM Auto_Order_Settings WHERE user_id = ?').get(req.params.userId);
  res.json(settings || { enabled: 0, breakfast_time: '07:30' });
});

app.post('/api/settings/auto-order', (req, res) => {
  const { userId, breakfast_time, enabled } = req.body;
  const stmt = db.prepare('INSERT OR REPLACE INTO Auto_Order_Settings (user_id, breakfast_time, enabled) VALUES (?, ?, ?)');
  stmt.run(userId, breakfast_time, enabled ? 1 : 0);
  res.json({ success: true });
});

// --- Vite Integration ---

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve('dist/index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
