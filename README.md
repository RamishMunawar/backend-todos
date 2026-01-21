# Card Dashboard Backend API

A production-ready REST API backend for a card-based dashboard application built with Node.js, Express.js, MongoDB, and Mongoose.

## Features

- ✅ JWT-based authentication
- ✅ User registration and login
- ✅ Full CRUD operations for cards
- ✅ Pagination, search, and filtering
- ✅ Role-based access control (Admin/User)
- ✅ Input validation
- ✅ Security middleware (Helmet, Rate Limiting)
- ✅ Error handling
- ✅ MongoDB integration with Mongoose

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- express-validator
- helmet
- express-rate-limit

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb+srv://root:root@codding.zdmvvr8.mongodb.net/cardapp?appName=codding

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=30d

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

### 3. Run the Server

```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Cards (All Protected)

- `POST /api/cards` - Create a new card
- `GET /api/cards` - Get all cards (with pagination, search, filter)
- `GET /api/cards/:id` - Get single card
- `PUT /api/cards/:id` - Update card
- `DELETE /api/cards/:id` - Delete card

### Query Parameters for GET /api/cards

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 12)
- `search` - Search by title
- `status` - Filter by status (Active, Pending, Completed)
- `priority` - Filter by priority (Low, Medium, High)
- `sortBy` - Sort field (createdAt, title, priority)
- `sortOrder` - Sort order (asc, desc)

## Card Model

```javascript
{
  title: String (required, max 100 chars),
  shortDescription: String (required, max 200 chars),
  fullDescription: String (required, max 2000 chars),
  status: String (Active | Pending | Completed),
  priority: String (Low | Medium | High),
  image: String (optional URL),
  userId: ObjectId (required),
  createdAt: Date,
  updatedAt: Date
}
```

## Authentication

All card endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Project Structure

```
backend-todo/
├── Models/
│   ├── User.js
│   └── Card.js
├── controllers/
│   ├── authController.js
│   ├── cardController.js
│   └── errorHandler.js
├── routes/
│   ├── authRoutes.js
│   └── cardRoutes.js
├── middleware/
│   ├── auth.js
│   └── validation.js
├── utils/
│   └── generateToken.js
├── app.js
└── package.json
```

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Rate limiting (100 requests per 15 minutes)
- Helmet for secure headers
- Input validation
- CORS configuration
- Owner/admin authorization checks
