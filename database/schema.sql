-- Database and User permissions
CREATE DATABASE IF NOT EXISTS bhoominova_db;
USE bhoominova_db;

-- We rely on SQLAlchemy Base.metadata.create_all() for precise ORM matching,
-- but here is the raw SQL representation for reference:

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('FARMER', 'LANDOWNER') NOT NULL,
    location VARCHAR(255),
    profile_photo VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS lands (
    id INT AUTO_INCREMENT PRIMARY KEY,
    owner_id INT,
    size FLOAT NOT NULL,
    location VARCHAR(255) NOT NULL,
    previous_crop VARCHAR(100),
    season VARCHAR(50),
    price FLOAT NOT NULL,
    fertility_score FLOAT,
    images VARCHAR(1024),
    status ENUM('AVAILABLE', 'OCCUPIED') DEFAULT 'AVAILABLE',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    land_id INT,
    farmer_id INT,
    status ENUM('PENDING', 'ACCEPTED', 'REJECTED') DEFAULT 'PENDING',
    message VARCHAR(500),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (land_id) REFERENCES lands(id) ON DELETE CASCADE,
    FOREIGN KEY (farmer_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS saved_lands (
    id INT AUTO_INCREMENT PRIMARY KEY,
    land_id INT,
    farmer_id INT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (land_id) REFERENCES lands(id) ON DELETE CASCADE,
    FOREIGN KEY (farmer_id) REFERENCES users(id) ON DELETE CASCADE
);
