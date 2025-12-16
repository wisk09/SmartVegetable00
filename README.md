
  # Smart Vegetable Planting Assistant

  This is a code bundle for Smart Vegetable Planting Assistant. The original project is available at https://www.figma.com/design/F3ZTWqStZXqO8TcLnmlTbz/Smart-Vegetable-Planting-Assistant.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
 
Server (API)

1. Server code is in the `server/` folder. It provides a minimal `/api/register` endpoint that inserts users into a MySQL `user` table. Profile pictures are handled separately in the profile page after login.

2. Setup:
   - Copy `server/.env.example` → `server/.env` and set DB credentials.
   - Create DB and table (example):

```sql
CREATE DATABASE svpa;
USE svpa;

CREATE TABLE `user` (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  profile_picture VARCHAR(512)
);
```

3. Install and run the server:

```bash
cd server
npm install
npm run dev
```

4. The frontend `Register` page now POSTs to `/api/register` excluding `profile_picture`. After successful registration it redirects to `/login`.
  # SmartVegetable00
