#  CSV to MySQL Conversion and API Consumption

This project converts data stored in CSV files into JavaScript objects, inserts them into a MySQL database, and then exposes that data through REST endpoints to be consumed from a frontend.

---

## Financial Data Management System for Fintech Payments

This system organizes scattered financial data from payment platforms like Nequi and Daviplata into a secure database. Instead of managing information in multiple Excel files, everything is stored in one place, making it easy to search, update, and track payments. Users can add, view, or filter transactions through a simple web interface — no technical skills needed. It saves time, reduces errors, and improves financial control.

---

## 🚀 Technologies Used

- Node.js
- Express.js
- MySQL
- HTML, CSS, JavaScript (Frontend)
- csv-parser (to load data from CSV files)
- vite

---

## 📁 Project Structure
```bash
Structure/
├── backend/
│   ├── data/
        ├── 01_usuarios.csv
        ├── 02_facturas.csv
        ├── 03_transacciones.csv
│   ├── seeders/
│   │   ├── load_facturas.js
│   │   ├── load_transacciones.js
│   │   ├── load_usuarios.js
│   │   └── run_seeders.js
│   ├── db.js
│   └── index.js
│
├── docs/
│
├── frontend/
│   └── app/
│       ├── css/
│       └── js/
│           └── main.js
│
├── index.html
├── package.json
└── README.md
```

## 📦 Installation

1.Clone the repository:

```bash
https://github.com/ORPAND21/modulo4_pruebadedesempeno.git
```
2. Install dependencies:

```bash
npm install
npm install mysql2
npm install cvs-parser
npm install fs
npm install cors
npm install express
npm install path
```
---

3. Database Connection:
- Configure MySQL connection credentials.
- Create the necessary database and tables.

---

4. CSV File Preparation:
- Normalize data using Excel or another tool.
- Save as `.csv` files.
- Create an **entity-relationship diagram**.
- Properly organize tables with **FOREIGN KEY** constraints.

---

5. Data Loading:
- Parse CSV into objects using `csv-parser`.
- Insert data into the MySQL database.

---

6. Backend Endpoints Creation:
- Set up a server with **Express**.
- Implement routes for HTTP methods:
  - **GET** – Retrieve records
  - **POST** – Add records
  - **PUT** – Update records
  - **DELETE** – Delete records
- Test with **Postman**.

---

7. Frontend Consumption:
- Use **fetch** to call the endpoints.
- Render data in the interface.
- Implement forms for full CRUD functionality.

---

8. Project Flow:
- CSV → JS Objects → MySQL  
- REST API (Express)  
- Frontend consumes data with fetch

---

9. Start the backend:
```bash
node backend/server/index.js
```
---

10. Start the frontend:
```bash
npm run dev
```
---
##  Ejemplo Visual (Diagrama Simplificado)
```
[ CSV ] → [ Node.js + csv-parser ] → [ MySQL ]
                                   ↓
                            [ API REST ]
                                   ↓
                            [ Frontend ]
```

---

##  Project Status
🔹 Functional CRUD  
🔹 Database populated from CSV  
🔹 Client-server communication established