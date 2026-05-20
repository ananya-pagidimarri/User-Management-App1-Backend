# User Management Backend

Backend API for the User Management System built using Node.js, Express.js, MongoDB, and Mongoose.

---

# Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose

---

# Folder Structure

```bash
backend/
│
├── APIs/
│   └── UserAPI.js
│
├── models/
│   └── UserModel.js
│
├── .env
├── package.json
├── package-lock.json
└── server.js
```

---

# Features

- Create user
- Read all users
- Read user by ID
- Update user
- Delete user
- Activate user
- Deactivate user

---

# User Schema

```js
{
  name: String,
  email: String,
  dateOfBirth: Date,
  mobileNumber: Number,
  status: Boolean
}
```

---

# API Endpoints

Base URL:

```bash
/api/users
```

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /create | Create user |
| GET | /readAll | Get all users |
| GET | /read/:id | Get user by ID |
| PUT | /update/:id | Update user |
| DELETE | /delete/:id | Delete user |
| PATCH | /activate/:id | Activate user |
| PATCH | /deactivate/:id | Deactivate user |

---

# Installation

## Move to backend folder

```bash
cd backend
```

## Install dependencies

```bash
npm install
```

---

# Environment Variables

Create `.env` file:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
```

---

# Run Server

```bash
nodemon server.js
```

Server runs on:

```bash
http://localhost:4000
```

---

# Backend Flow

```text
Client Request
      ↓
Express Routes
      ↓
Controller Logic
      ↓
Mongoose Model
      ↓
MongoDB Database
      ↓
Response Sent Back
```

---

# Dependencies

```bash
npm install express mongoose cors dotenv nodemon
```

