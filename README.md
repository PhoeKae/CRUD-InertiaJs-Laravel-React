# Laravel + Inertia.js + React CRUD Application

This is a simple CRUD (Create, Read, Update, Delete) application built with:
- **Laravel** (Backend)
- **Inertia.js** (Bridging Laravel & React)
- **React.js** (Frontend)
- **Bootstrap** (UI Styling)
- **MySQL** (Database)

---

## 📌 Features
- Create, Read, Update, and Delete tasks
- Real-time form validation with Laravel
- Toast notifications for success messages
- Responsive UI with Bootstrap

---

## ⚙️ Installation Guide

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/inertia-crud.git

cd inertia-crud

composer install

npm install

DB_DATABASE=your_database
DB_USERNAME=your_username
DB_PASSWORD=your_password

php artisan key:generate

php artisan migrate

npm run dev

php artisan serve

Made with ❤️ using Laravel, Inertia.js, and React.
