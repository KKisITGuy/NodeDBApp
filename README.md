# Simple Node.js + Express + MySQL 

## Folder Structure
```
mybiz-crud/  
├─ README.md  
├─ schema.sql  
├─ src/  
│  ├─ server.js  
│  ├─ db.js  
│  └─ routes/  
│    └─ customers.js  
└─ public/  
   ├─ css/  
   │  └─ styles.css  
   ├─ index.html  
   ├─ add.html  
   ├─ view.html  
   ├─ edit.html  
   └─ js/  
      ├─ common.js  
      ├─ index.js  
      ├─ add.js  
      ├─ view.js  
      └─ edit.js  
```

## Prerequisites

- Node.js 18+ and npm
- MySQL 8.x (or compatible)

## Setup

1. Create the database and seed data:

   ```cmd
   mysql -u <user> -p < schema.sql
   ```

2. Download library / packages:

   ```cmd
   npm install express@4 mysql2 
   ```

3. Change connection string:

   ```bash
     DB_HOST = '127.0.0.1',
      DB_USER = 'root',
      DB_PASSWORD = '',
      DB_NAME = 'MyBiz',
      DB_PORT = 3306
   ```

4. Run and Open the app:

   ```
   node src/server.js
   http://localhost:3000
   ```

## Notes

- All pages use a consistent minimal style.
- Index page lists **serial number**, `fullname`, `addressline` with **View/Edit/Delete** per row.
- Add/View/Edit are separate pages with consistent layout.
- **Cancel** on all forms returns to the previous page.
- **View** page has no Edit.
- The `schema.sql` script **drops and recreates** the database to allow re-running for recovery.

## API (internal)

- `GET /api/customers` — list customers (limited columns for the list)
- `GET /api/customers/:id` — get one customer (all columns)
- `POST /api/customers` — create
- `PUT /api/customers/:id` — update
- `DELETE /api/customers/:id` — delete
