import express from 'express';
import cors from 'cors';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import db from './db.ts';

const JWT_SECRET = process.env.JWT_SECRET || 'luxe_stay_secret_key_123';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // --- AUTH API ---

  app.post('/api/register', async (req, res) => {
    const { username, email, password } = req.body;
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const [result]: any = await db.execute(
        'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
        [username, email, hashedPassword]
      );
      res.status(201).json({ message: 'User registered successfully', userId: result.insertId });
    } catch (error: any) {
      res.status(400).json({ error: error.message || 'Registration failed' });
    }
  });

  app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    try {
      const [rows]: any = await db.query('SELECT * FROM users WHERE email = ?', [email]);
      const user = rows[0];
      
      if (!user) return res.status(401).json({ error: 'Invalid credentials' });

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

      const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
      res.json({ token, user: { id: user.id, username: user.username, email: user.email, role: user.role } });
    } catch (error: any) {
      res.status(500).json({ error: 'Login failed' });
    }
  });

  // --- ROOMS API ---

  app.get('/api/rooms', async (req, res) => {
    try {
      const [rooms]: any = await db.query('SELECT * FROM rooms WHERE is_available = 1');
      res.json(rooms);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch rooms' });
    }
  });

  app.get('/api/rooms/:id', async (req, res) => {
    try {
      const [rows]: any = await db.query('SELECT * FROM rooms WHERE id = ?', [req.params.id]);
      if (rows.length === 0) return res.status(404).json({ error: 'Room not found' });
      res.json(rows[0]);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch room details' });
    }
  });

  // --- BOOKINGS API ---

  const authenticateToken = (req: any, res: any, next: any) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.sendStatus(403);
      req.user = user;
      next();
    });
  };

  const isAdmin = (req: any, res: any, next: any) => {
    if (req.user && req.user.role === 'admin') {
      next();
    } else {
      res.status(403).json({ error: 'Admin access required' });
    }
  };

  // --- ADMIN API ---

  app.get('/api/admin/stats', authenticateToken, isAdmin, async (req, res) => {
    try {
      const [[{ total_revenue }]]: any = await db.query('SELECT SUM(total_price) as total_revenue FROM bookings WHERE status = "confirmed"');
      const [[{ total_bookings }]]: any = await db.query('SELECT COUNT(*) as total_bookings FROM bookings');
      const [[{ total_rooms }]]: any = await db.query('SELECT COUNT(*) as total_rooms FROM rooms');
      const [[{ total_users }]]: any = await db.query('SELECT COUNT(*) as total_users FROM users');
      
      res.json({
        total_revenue: total_revenue || 0,
        total_bookings,
        total_rooms,
        total_users
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch stats' });
    }
  });

  app.get('/api/admin/bookings', authenticateToken, isAdmin, async (req, res) => {
    try {
      const [bookings]: any = await db.query(`
        SELECT b.*, r.name as room_name, u.username as user_name, u.email as user_email
        FROM bookings b
        JOIN rooms r ON b.room_id = r.id
        JOIN users u ON b.user_id = u.id
        ORDER BY b.created_at DESC
      `);
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch all bookings' });
    }
  });

  app.get('/api/admin/users', authenticateToken, isAdmin, async (req, res) => {
    try {
      const [users]: any = await db.query('SELECT id, username, email, role, created_at FROM users');
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch users' });
    }
  });

  app.post('/api/admin/rooms', authenticateToken, isAdmin, async (req, res) => {
    const { name, type, price, description, amenities, image_url, gallery_urls } = req.body;
    try {
      await db.execute(
        'INSERT INTO rooms (name, type, price, description, amenities, image_url, gallery_urls) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [name, type, price, description, amenities, image_url, gallery_urls]
      );
      res.status(201).json({ message: 'Room created successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to create room' });
    }
  });

  app.put('/api/admin/rooms/:id', authenticateToken, isAdmin, async (req, res) => {
    const { name, type, price, description, amenities, image_url, gallery_urls, is_available } = req.body;
    try {
      await db.execute(
        'UPDATE rooms SET name = ?, type = ?, price = ?, description = ?, amenities = ?, image_url = ?, gallery_urls = ?, is_available = ? WHERE id = ?',
        [name, type, price, description, amenities, image_url, gallery_urls, is_available, req.params.id]
      );
      res.json({ message: 'Room updated successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to update room' });
    }
  });

  app.delete('/api/admin/rooms/:id', authenticateToken, isAdmin, async (req, res) => {
    try {
      await db.execute('DELETE FROM rooms WHERE id = ?', [req.params.id]);
      res.json({ message: 'Room deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete room' });
    }
  });

  app.patch('/api/admin/bookings/:id/status', authenticateToken, isAdmin, async (req, res) => {
    const { status } = req.body;
    try {
      await db.execute('UPDATE bookings SET status = ? WHERE id = ?', [status, req.params.id]);
      res.json({ message: 'Booking status updated' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to update booking status' });
    }
  });

  app.patch('/api/admin/users/:id/role', authenticateToken, isAdmin, async (req, res) => {
    const { role } = req.body;
    try {
      await db.execute('UPDATE users SET role = ? WHERE id = ?', [role, req.params.id]);
      res.json({ message: 'User role updated' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to update user role' });
    }
  });

  app.post('/api/book', authenticateToken, async (req: any, res) => {
    const { roomId, checkIn, checkOut, totalPrice, guestName, guestPhone } = req.body;
    const userId = req.user.id;

    try {
      await db.execute(
        'INSERT INTO bookings (user_id, room_id, check_in, check_out, total_price, guest_name, guest_phone) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [userId, roomId, checkIn, checkOut, totalPrice, guestName, guestPhone]
      );
      res.status(201).json({ message: 'Booking successful' });
    } catch (error) {
      res.status(500).json({ error: 'Booking failed' });
    }
  });

  app.put('/api/bookings/:id', authenticateToken, async (req: any, res) => {
    const { checkIn, checkOut, guestName, guestPhone, totalPrice } = req.body;
    const userId = req.user.id;
    const bookingId = req.params.id;

    try {
      // Ensure the booking belongs to the user
      const [rows]: any = await db.query('SELECT * FROM bookings WHERE id = ? AND user_id = ?', [bookingId, userId]);
      if (rows.length === 0) return res.status(404).json({ error: 'Booking not found' });

      await db.execute(
        'UPDATE bookings SET check_in = ?, check_out = ?, guest_name = ?, guest_phone = ?, total_price = ? WHERE id = ?',
        [checkIn, checkOut, guestName, guestPhone, totalPrice, bookingId]
      );
      res.json({ message: 'Booking updated successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to update booking' });
    }
  });

  app.delete('/api/bookings/:id', authenticateToken, async (req: any, res) => {
    const userId = req.user.id;
    const bookingId = req.params.id;

    try {
      const [rows]: any = await db.query('SELECT * FROM bookings WHERE id = ? AND user_id = ?', [bookingId, userId]);
      if (rows.length === 0) return res.status(404).json({ error: 'Booking not found' });

      await db.execute('DELETE FROM bookings WHERE id = ?', [bookingId]);
      res.json({ message: 'Booking cancelled successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to cancel booking' });
    }
  });

  app.get('/api/my-bookings', authenticateToken, async (req: any, res) => {
    const userId = req.user.id;
    try {
      const [bookings]: any = await db.query(`
        SELECT b.*, r.name as room_name, r.image_url, r.price as price_per_night
        FROM bookings b 
        JOIN rooms r ON b.room_id = r.id 
        WHERE b.user_id = ?
        ORDER BY b.created_at DESC
      `, [userId]);
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch bookings' });
    }
  });

  // --- VITE MIDDLEWARE ---

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
