# 🏪 StoreVista – Smart Store Rating & Management Platform

StoreVista is a full-stack web application that provides a platform for users to explore stores, submit ratings, and manage their rating activities. It includes role-based dashboards for System Administrators, Normal Users, and Store Owners.

## 🚀 Key Features

### 👨‍💼 System Administrator
- Admin dashboard with users, stores, and ratings statistics.
- Create and manage users.
- Search and filter users by name, email, and role.
- Add and manage stores.
- Search and view store information.
- View individual user details.

### 👤 Normal User
- User registration and login.
- Browse and search stores by name and address.
- View overall store ratings.
- Submit ratings from 1 to 5.
- Update previously submitted ratings.
- View personal rating history.
- Change account password.

### 🏬 Store Owner
- Owner dashboard.
- View average store rating.
- View total ratings received.
- View customer ratings.
- Search customer rating information.
- Change account password.

### 🔐 Authentication & Security
- JWT-based authentication.
- Role-based authorization.
- Password hashing using bcrypt.
- Forgot password functionality.
- Password reset through email.
- Protected API endpoints.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Authentication | JWT, bcrypt |
| API Communication | Axios, REST APIs |
| Tools | VS Code, Postman, Git, GitHub |

## 📁 Project Structure

```text
StoreVista/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
│
├── .gitignore
├── README.md
├── package.json
└── package-lock.json
```

## ⚙️ Installation & Setup

### Prerequisites

Install the following:

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/DnyaneshwariGarole/store-vista.git
cd store-vista
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Backend

Create a `.env` file inside the `backend` folder.

Use `backend/.env.example` as a reference and configure your database, JWT, and email credentials.

### 4. Configure PostgreSQL

Create a database named:

```sql
CREATE DATABASE Task;
```

Configure your PostgreSQL credentials in `backend/.env`.

Ensure the required application tables are created before running the backend.

### 5. Run the Application

From the root project directory, execute:

```bash
npm run dev
```

The application will be available at:

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password` | Reset password |
| PUT | `/api/auth/change-password` | Change password |

### Admin

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/admin/dashboard` | Admin dashboard |
| POST | `/api/admin/users` | Create user |
| GET | `/api/admin/users` | View users |
| POST | `/api/admin/stores` | Create store |
| GET | `/api/admin/stores` | View stores |
| GET | `/api/admin/users/:id` | View user details |

### Normal User

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/user/stores` | View stores |
| GET | `/api/user/stores/:id` | View store details |
| POST | `/api/user/ratings` | Submit or update rating |
| GET | `/api/user/ratings/my` | View personal ratings |

### Store Owner

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/owner/dashboard` | Owner dashboard |
| GET | `/api/owner/ratings` | View customer ratings |

## ⭐ Rating System

- Users can rate stores on a scale of 1 to 5.
- Each user can submit one rating per store.
- Users can update their existing ratings.
- Store average ratings are calculated from submitted ratings.

## 🔒 Security

- Passwords are hashed using bcrypt.
- JWT tokens are used for authentication.
- Role-based authorization protects restricted routes.
- Sensitive configuration is stored in environment variables.
- Database queries use parameterized SQL.

## 👩‍💻 Developer

**Dnyaneshwari Garole**

GitHub: [DnyaneshwariGarole](https://github.com/DnyaneshwariGarole)

LinkedIn: [Dnyaneshwari Garole](https://www.linkedin.com/in/dnyaneshwari-garole-429202280/)

---

⭐ **StoreVista – Smart Store Rating & Management Platform**