# 🛒 Backend

This is the **backend** of an E-Commerce application built using:
- **Node.js** & **Express.js**
- **PostgreSQL** as the database
- **Knex.js** as the query builder
- **Bookshelf.js** as the ORM

---

## ⚙️ Project Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/e-commerce-backend.git
cd e-commerce-backend

2️⃣ Install dependencies
npm install

3️⃣ Configure environment variables
Create a .env file in the root directory and add the following:

NODE_ENV="development"
DB_HOST="localhost"
DB_PORT="5432"
DB_USER="postgres"
DB_PASSWORD="12345"
DB_NAME="e_commerce"
DB_SSL="false"

4️⃣ Database Migrations and Seeds

🔹 Run Migrations
npm run migrate

🔹 Rollback Migrations
npm run rollback

🧩 Example 1: Rollback only the last migration
npm run rollback -- --step=1

🧩 Example 2: Rollback two recent migrations
npm run rollback -- --step=2

🧩 Example 3: Rollback everything
npm run rollback -- --all

🔹 Run Seed Files
npm run seed

🔹 Create a New Migration File
npm run make-migration <migration_name>

Example:
npm run make-migration create_users_table

5️⃣ Start the Development Server
npm run dev

Server will start on:
👉 http://localhost:5000

📁 Folder Structure
backend/
├── src/
│   ├── config/
│   │   ├── knexfile.js
│   │   └── bookshelf.js
│   ├── database/
│   │   ├── migrations/
│   │   ├── seeds/
│   │   └── queries/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── constants/
│   ├── utils/
│   └── index.js
├── .env
├── package.json
└── README.md


