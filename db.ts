import Database from 'better-sqlite3';
import path from 'path';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

// --- DATABASE SELECTION LOGIC ---
// If DB_HOST is defined, we assume the user wants to use MySQL (Local XAMPp/WAMP)
const useMySQL = !!process.env.DB_HOST;

let db: any;

if (useMySQL) {
  console.log('-------------------------------------------');
  console.log('🚀 DATABASE: Using MySQL (Local XAMPP/WAMP)');
  console.log(`📍 Host: ${process.env.DB_HOST}`);
  console.log(`📂 Database: ${process.env.DB_NAME}`);
  console.log('-------------------------------------------');
  
  db = mysql.createPool({
    host: process.env.DB_HOST || 'hotel.digitallyfox.com',
    user: process.env.DB_USER || 'rootbaid',
    password: process.env.DB_PASSWORD || 'hotel_baid',
    database: process.env.DB_NAME || 'hotel_baid',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
} else {
  console.log('-------------------------------------------');
  console.log('⚠️  DATABASE: Using SQLite (Fallback Mode)');
  console.log('💡 Reason: DB_HOST not found in .env file');
  console.log('📍 File: hotel.sqlite');
  console.log('-------------------------------------------');
  
  const sqlite = new Database(path.join(process.cwd(), 'hotel.sqlite'));

  // Initialize Enhanced SQLite tables
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS rooms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      price REAL NOT NULL,
      description TEXT,
      amenities TEXT,
      image_url TEXT,
      gallery_urls TEXT,
      is_available INTEGER DEFAULT 1,
      rating REAL DEFAULT 5.0
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      room_id INTEGER NOT NULL,
      check_in TEXT NOT NULL,
      check_out TEXT NOT NULL,
      guest_name TEXT,
      guest_phone TEXT,
      total_price REAL NOT NULL,
      status TEXT DEFAULT 'confirmed',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (room_id) REFERENCES rooms(id)
    );
  `);

  // Migration: Ensure guest_name and guest_phone exist in bookings
  try {
    sqlite.exec(`ALTER TABLE bookings ADD COLUMN guest_name TEXT;`);
  } catch (e) { /* Column might already exist */ }
  try {
    sqlite.exec(`ALTER TABLE bookings ADD COLUMN guest_phone TEXT;`);
  } catch (e) { /* Column might already exist */ }

  // Seed rooms if empty
  const roomCount = sqlite.prepare('SELECT COUNT(*) as count FROM rooms').get() as { count: number };
  if (roomCount.count === 0) {
    const insertRoom = sqlite.prepare('INSERT INTO rooms (name, type, price, description, amenities, image_url, gallery_urls) VALUES (?, ?, ?, ?, ?, ?, ?)');
    insertRoom.run('The Kasbah Royal Suite', 'Presidential', 850.00, 'Our most prestigious suite offering a 360-degree view of the Mohammedia coastline and the Atlantic Ocean. Features traditional Moroccan zellige and modern luxury.', 'Private Pool, Butler Service, Ocean View, Spa Access, Gourmet Minibar', 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80', 'img1,img2,img3');
    insertRoom.run('Sablettes Beach Pavilion', 'Villa', 620.00, 'A private sanctuary steps away from the famous Sablettes beach. Enjoy the sea breeze from your private terrace and garden.', 'Beachfront, Outdoor Shower, King Bed, Nespresso Machine', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80', 'img1,img2');
    insertRoom.run('The Jasmine Garden Deluxe', 'Deluxe', 380.00, 'Located in the heart of our botanical gardens, this room offers serenity and the sweet scent of Mohammedia’s famous flowers.', 'Garden View, Balcony, High-speed Wi-Fi, Marble Bathroom', 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80', 'img1');
    insertRoom.run('Marina Yacht Club Room', 'Executive', 450.00, 'Sophisticated design inspired by the Mohammedia Marina. Perfect for those who appreciate nautical elegance and city views.', 'City View, Workspace, Smart TV, Premium Linens', 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80', 'img1');
  }

  // Promote specific user to admin for testing
  try {
    sqlite.prepare('UPDATE users SET role = "admin" WHERE email = "marwanbaid2@gmail.com"').run();
  } catch (e) { /* User might not exist yet */ }

  // --- UNIFIED DATABASE INTERFACE ---
  // This wrapper makes SQLite behave like MySQL (async/await)
  db = {
    query: async (sql: string, params: any[] = []) => {
      const rows = sqlite.prepare(sql).all(...params);
      return [rows, null]; // Returns [rows, fields] like mysql2
    },
    execute: async (sql: string, params: any[] = []) => {
      const result = sqlite.prepare(sql).run(...params);
      return [{ insertId: result.lastInsertRowid, affectedRows: result.changes }, null];
    }
  };
}

export default db;
