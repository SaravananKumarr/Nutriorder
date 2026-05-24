-- NutriOrder Database Schema

CREATE TABLE IF NOT EXISTS Users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    age INTEGER,
    weight REAL,
    height REAL,
    fitness_goal TEXT CHECK(fitness_goal IN ('Weight Loss', 'Muscle Gain', 'Maintenance'))
);

CREATE TABLE IF NOT EXISTS Food_Items (
    food_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    calories INTEGER NOT NULL,
    protein REAL NOT NULL,
    carbs REAL NOT NULL,
    fat REAL NOT NULL,
    price REAL NOT NULL,
    image_url TEXT
);

CREATE TABLE IF NOT EXISTS Orders (
    order_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    total_calories INTEGER NOT NULL,
    total_protein REAL NOT NULL,
    total_price REAL NOT NULL,
    FOREIGN KEY (user_id) REFERENCES Users(id)
);

CREATE TABLE IF NOT EXISTS Order_Items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    food_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    FOREIGN KEY (order_id) REFERENCES Orders(order_id),
    FOREIGN KEY (food_id) REFERENCES Food_Items(food_id)
);

CREATE TABLE IF NOT EXISTS Nutrition_Log (
    log_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    date DATE NOT NULL,
    calories_consumed INTEGER DEFAULT 0,
    protein_consumed REAL DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES Users(id)
);

CREATE TABLE IF NOT EXISTS Auto_Order_Settings (
    user_id INTEGER PRIMARY KEY,
    breakfast_time TEXT,
    enabled BOOLEAN DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES Users(id)
);

-- Seed Data
INSERT OR IGNORE INTO Food_Items (name, calories, protein, carbs, fat, price, image_url) VALUES 
('Grilled Chicken Salad', 350, 35, 10, 15, 12.99, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80'),
('Quinoa Protein Bowl', 450, 20, 60, 12, 10.50, 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80'),
('Salmon with Asparagus', 400, 30, 5, 25, 18.00, 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80'),
('Protein Oats with Berries', 320, 25, 40, 6, 8.50, 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=500&q=80'),
('Egg Breakfast Bowl', 380, 28, 15, 20, 9.00, 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&q=80'),
('Protein Smoothie', 250, 30, 20, 5, 7.00, 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500&q=80'),
('Lentil Soup', 280, 18, 45, 4, 6.50, 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80'),
('Avocado Toast with Egg', 310, 15, 25, 18, 11.00, 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&q=80');
