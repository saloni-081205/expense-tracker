# 💰 Expense Tracker - Full Stack Application

A comprehensive expense tracking application built with React, PHP, and MySQL. Manage your income, expenses, categories, and generate detailed financial reports with an intuitive dashboard.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [UI Screens](#ui-screens)
- [Validation Rules](#validation-rules)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Authentication Module
- User Registration with validation
- User Login with session management
- Secure password hashing
- Session token generation

### Dashboard
- Summary Cards (Total Income, Total Expense, Current Balance, Total Transactions)
- Recent Transactions (Latest 5)
- Expense by Category visualization

### Category Management
- Add, Edit, Delete Categories
- Income Categories (Salary, Bonus, Interest, etc.)
- Expense Categories (Food, Fuel, Rent, Shopping, etc.)

### Income Management
- Add, Edit, Delete Income Records
- Multiple Payment Methods (Cash, UPI, Credit Card, Bank Transfer)
- Date-based tracking
- Category association

### Expense Management
- Add, Edit, Delete Expense Records
- Multiple Payment Methods
- Date-based tracking
- Category association

### Reports Module
- Monthly Summary (Total Income, Total Expense, Balance)
- Category-wise Expenses
- Filter options:
  - Today
  - This Week
  - This Month
  - Custom Date Range
- Daily Summary with Net calculations

### Profile Management
- Update Name
- Update Email
- Change Password with current password verification

## 🛠️ Tech Stack

### Frontend
- **React 18** with Hooks
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router DOM** - Navigation
- **React Icons** - Icon library
- **Axios** - HTTP client

### Backend
- **PHP 7.4+** - REST API
- **MySQL** - Database
- **PDO** - Database connection
- **Password Hashing** - Secure authentication

### Development Tools
- **MAMP** - Local development server
- **Git** - Version control
- **VS Code** - Recommended IDE

## 📁 Project Structure

```
expense_tracker/
├── Frontend/                    # React + Vite Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Categories.jsx
│   │   │   ├── IncomeList.jsx
│   │   │   ├── AddIncome.jsx
│   │   │   ├── ExpenseList.jsx
│   │   │   ├── AddExpense.jsx
│   │   │   ├── Reports.jsx
│   │   │   └── Profile.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── Backend/                     # PHP REST API
│   ├── api/
│   │   ├── login.php
│   │   ├── register.php
│   │   ├── dashboard.php
│   │   ├── categories.php
│   │   ├── income.php
│   │   ├── expense.php
│   │   ├── reports.php
│   │   └── profile.php
│   ├── config/
│   │   └── database.php
│   └── .htaccess
│
└── Database/
    └── expense_tracker.sql      # Database schema
```

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MAMP](https://www.mamp.info/) (for local PHP/MySQL server)
- [Git](https://git-scm.com/)
- A modern web browser

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/expense-tracker.git
cd expense-tracker
```

### 2. Database Setup

1. Start MAMP and open phpMyAdmin
2. Create a new database named `expense_tracker`
3. Import the SQL file:
   ```sql
   -- Copy and run the SQL from Database/expense_tracker.sql
   ```

### 3. Backend Setup

1. Copy the `Backend` folder to MAMP's htdocs directory:
   ```bash
   cp -r Backend /Applications/MAMP/htdocs/expense_tracker/
   ```
   *(Path may vary based on your MAMP installation)*

2. Update database credentials in `Backend/config/database.php`:
   ```php
   $host = "localhost";
   $dbname = "expense_tracker";
   $username = "root";      // Your MySQL username
   $password = "root";      // Your MySQL password
   ```

3. Make sure MAMP is running on port 8888 (default) or update the API URLs in frontend accordingly.

### 4. Frontend Setup

```bash
cd Frontend
npm install
```

## 🚀 Running the Application

### Start Backend Server
1. Launch MAMP
2. Start Apache and MySQL servers
3. Backend will be available at: `http://localhost:8888/expense_tracker/Backend/api/`

### Start Frontend Development Server
```bash
cd Frontend
npm run dev
```

The application will be available at: `http://localhost:3000`

### Build for Production
```bash
cd Frontend
npm run build
```

## 📡 API Endpoints

| Endpoint | Method | Description | Parameters |
|----------|--------|-------------|------------|
| `/api/register.php` | POST | Register new user | first_name, last_name, username, email, password, confirm_password |
| `/api/login.php` | POST | Login user | email, password |
| `/api/dashboard.php` | GET | Get dashboard data | user_id |
| `/api/categories.php` | GET | Get categories | user_id, type (optional) |
| `/api/categories.php` | POST | Add category | user_id, category_name, type |
| `/api/categories.php` | PUT | Update category | user_id, id, category_name |
| `/api/categories.php` | DELETE | Delete category | user_id, id |
| `/api/income.php` | GET | Get income records | user_id, id (optional) |
| `/api/income.php` | POST | Add income | user_id, category_id, amount, payment_method, description, date |
| `/api/income.php` | PUT | Update income | user_id, id, category_id, amount, payment_method, description, date |
| `/api/income.php` | DELETE | Delete income | user_id, id |
| `/api/expense.php` | GET | Get expense records | user_id, id (optional) |
| `/api/expense.php` | POST | Add expense | user_id, category_id, amount, payment_method, description, date |
| `/api/expense.php` | PUT | Update expense | user_id, id, category_id, amount, payment_method, description, date |
| `/api/expense.php` | DELETE | Delete expense | user_id, id |
| `/api/reports.php` | GET | Get reports | user_id, filter, start_date, end_date |
| `/api/profile.php` | GET | Get user profile | user_id |
| `/api/profile.php` | PUT | Update profile | user_id, first_name, last_name |
| `/api/profile.php` | POST | Update email/password | user_id, email OR current_password, new_password |

## 🖥️ UI Screens

1. **Login** - User authentication
2. **Registration** - New user signup
3. **Dashboard** - Financial overview with summary cards
4. **Categories** - Manage income and expense categories
5. **Add Income** - Record new income
6. **Income List** - View all income records
7. **Add Expense** - Record new expense
8. **Expense List** - View all expense records
9. **Reports** - Financial reports with filters
10. **Profile** - Update user information

## ✅ Validation Rules

- **Required Fields**: All form fields are required
- **Valid Email**: Proper email format validation
- **Password**: Minimum 6 characters
- **Password Confirmation**: Must match password
- **Amount**: Must be greater than 0
- **Date**: Future dates not allowed
- **Category**: Mandatory for income/expense
- **Unique Email**: Email must be unique in the system

## 📸 Screenshots

### Dashboard
```
----------------------------------------
Welcome John
Income      Expense     Balance
₹85,000     ₹47,000     ₹38,000
----------------------------------------
Recent Transactions
Salary      +₹25,000
Fuel        -₹2,300
Shopping    -₹6,500
Food        -₹8,000
Internet    -₹1,200
----------------------------------------
Expense by Category
Food        ₹8,000
Shopping    ₹6,500
Fuel        ₹2,300
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

**⭐ Don't forget to star this repository if you found it helpful!**
