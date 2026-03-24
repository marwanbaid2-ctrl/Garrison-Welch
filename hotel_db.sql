-- SQL Script for BAID HOTEL Booking System
-- Database: hotel_db

CREATE DATABASE IF NOT EXISTS hotel_db;
USE hotel_db;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Rooms Table
CREATE TABLE IF NOT EXISTS rooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    description TEXT,
    amenities TEXT,
    image_url VARCHAR(255),
    gallery_urls TEXT,
    is_available BOOLEAN DEFAULT TRUE,
    rating DECIMAL(3, 1) DEFAULT 5.0
);

-- Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    room_id INT NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    guest_name VARCHAR(100),
    guest_phone VARCHAR(20),
    total_price DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'confirmed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id)
);

-- Seed Data for Rooms
INSERT INTO rooms (name, type, price, description, amenities, image_url, gallery_urls, rating) VALUES
('Royal Suite', 'Suite', 550.00, 'Experience ultimate luxury with panoramic ocean views and a private balcony.', 'Private Pool, Butler Service, Ocean View, Spa Access, Gourmet Minibar', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80,https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80', 5.0),
('Executive Deluxe', 'Deluxe', 320.00, 'Modern elegance meets comfort. Perfect for business or leisure.', 'High-speed Wi-Fi, Workspace, Smart TV, Premium Linens', 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80', 4.8),
('Ocean View Premium', 'Premium', 450.00, 'Wake up to the sound of waves in our premium ocean-facing room.', 'Beachfront, Outdoor Shower, King Bed, Nespresso Machine', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80', 4.9),
('Garden Terrace', 'Standard', 210.00, 'Quiet and serene room with a private terrace overlooking the gardens.', 'Garden View, Balcony, High-speed Wi-Fi, Marble Bathroom', 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80', 4.7);
