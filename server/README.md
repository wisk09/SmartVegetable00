Server API for Smart Vegetable Planting Assistant

Setup
1. Copy `.env.example` to `.env` and set the database credentials.

2. Create the database and `user` table (example SQL):

```sql
CREATE DATABASE SmartVegetable;
USE SmartVegetable;

CREATE TABLE `user` (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  profile_picture VARCHAR(512),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  is_active TINYINT(1) DEFAULT 1
);
```

3. Install and run the server:

```bash
cd server
npm install
npm run dev
```

API
- POST /api/register
  - Body: { username, email, password }
  - Returns 201 { ok: true, userId }
  - Returns 409 if username/email exists
  - profile_picture is intentionally omitted here; update profile picture later via authenticated endpoint

Notes
- Passwords are hashed with bcrypt before storing.
- This is a minimal example; add input validation, rate limiting, and authentication in production.
