# 📦 ParcelPro Backend API

A robust RESTful API for a parcel delivery management system built with Node.js, Express, MongoDB, and TypeScript.

---

## 🚀 Features

- ✅ **JWT Authentication** - Secure token-based authentication with refresh tokens
- ✅ **Role-Based Access Control** - Admin, Sender, and Receiver roles
- ✅ **User Management** - Registration, login, profile management
- ✅ **Parcel Management** - Create, update, delete, and track parcels
- ✅ **Status Tracking** - Real-time parcel status updates (Pending → Picked → In-Transit → Delivered)
- ✅ **User Blocking** - Admin can block/unblock users
- ✅ **Password Hashing** - Secure password storage with bcrypt
- ✅ **Input Validation** - Zod schema validation for all requests
- ✅ **Error Handling** - Centralized error handling middleware
- ✅ **TypeScript** - Full type safety and better developer experience

---

## 🛠️ Technology Stack

- **Runtime:** Node.js (v18+)
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** bcrypt
- **Validation:** Zod
- **Language:** TypeScript
- **HTTP Status:** http-status-codes

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
- **npm** or **yarn**
- **MongoDB** (local or MongoDB Atlas)
- **Git**

---

## 🔧 Installation

### 1. Clone the repository

```bash
git clone https://github.com/jamil908/Percell-Dalivery
cd parcelpro-backend
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/parcelpro
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/parcelpro

# JWT Secrets (Change these in production!)
JWT_ACCESS_SECRET=your-super-secret-access-key-change-this-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production

# JWT Expiry
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# CORS (Frontend URL)
CLIENT_URL=http://localhost:5173
```

### 4. Generate Strong JWT Secrets (Production)

```bash
# Run this in terminal to generate secure random strings
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## 🚀 Running the Application

### Development Mode (with hot reload)

```bash
npm run dev
# or
yarn dev
```

### Production Build

```bash
# Build TypeScript
npm run build

# Start production server
npm start
```

Server will start at: **http://localhost:5000**

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

---

## 🔐 Authentication Endpoints

### 1. Register User

**POST** `/api/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "sender"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "_id": "64abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "sender",
    "isBlocked": false
  }
}
```

---

### 2. Login User

**POST** `/api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "64abc123...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "sender",
      "isBlocked": false
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
  }
}
```

---

### 3. Refresh Token

**POST** `/api/auth/refresh-token`

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "New access token generated",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### 4. Logout

**POST** `/api/auth/logout`

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully",
  "data": null
}
```

---

## 👤 User Endpoints

### 1. Get Current User

**GET** `/api/users/me`

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response:**
```json
{
  "success": true,
  "user": {
    "_id": "64abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "sender",
    "isBlocked": false
  }
}
```

---

### 2. Get All Users (Admin Only)

**GET** `/api/users`

**Headers:**
```
Authorization: Bearer <adminAccessToken>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "64abc123...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "sender",
      "isBlocked": false,
      "createdAt": "2025-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### 3. Update User Role (Admin Only)

**PATCH** `/api/users/update-role/:id`

**Headers:**
```
Authorization: Bearer <adminAccessToken>
```

**Request Body:**
```json
{
  "role": "admin"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Role updated successfully",
  "user": {
    "_id": "64abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "admin"
  }
}
```

---

### 4. Block/Unblock User (Admin Only)

**PATCH** `/api/users/block/:id`

**Headers:**
```
Authorization: Bearer <adminAccessToken>
```

**Request Body:**
```json
{
  "isBlocked": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "User has been blocked successfully",
  "user": {
    "_id": "64abc123...",
    "name": "John Doe",
    "isBlocked": true
  }
}
```

---

### 5. Delete User (Admin Only)

**DELETE** `/api/users/:id`

**Headers:**
```
Authorization: Bearer <adminAccessToken>
```

**Response:**
```json
{
  "success": true,
  "message": "User has been deleted successfully",
  "user": {
    "_id": "64abc123...",
    "isDeleted": true
  }
}
```

---

## 📦 Parcel Endpoints

### 1. Create Parcel (Sender/Admin)

**POST** `/api/parcels`

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Request Body:**
```json
{
  "receiverName": "Jane Smith",
  "receiverAddress": "123 Main Street, Dhaka",
  "receiverPhone": "+880 1234-567890",
  "weight": 2.5,
  "status": "pending"
}
```

**Response:**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Parcel created successfully",
  "data": {
    "_id": "64xyz789...",
    "senderId": "64abc123...",
    "receiverName": "Jane Smith",
    "receiverAddress": "123 Main Street, Dhaka",
    "receiverPhone": "+880 1234-567890",
    "weight": 2.5,
    "status": "pending",
    "trackingId": "TRK001",
    "createdAt": "2025-01-20T12:00:00.000Z"
  }
}
```

---

### 2. Get All Parcels (Admin Only)

**GET** `/api/parcels`

**Headers:**
```
Authorization: Bearer <adminAccessToken>
```

**Response:**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "All parcels retrieved",
  "data": [
    {
      "_id": "64xyz789...",
      "senderId": {
        "_id": "64abc123...",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "receiverName": "Jane Smith",
      "receiverAddress": "123 Main Street, Dhaka",
      "receiverPhone": "+880 1234-567890",
      "weight": 2.5,
      "status": "in-transit",
      "createdAt": "2025-01-20T12:00:00.000Z"
    }
  ]
}
```

---

### 3. Get Parcel by ID

**GET** `/api/parcels/:id`

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response:**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Parcel retrieved",
  "data": {
    "_id": "64xyz789...",
    "senderId": {
      "_id": "64abc123...",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "receiverName": "Jane Smith",
    "receiverAddress": "123 Main Street, Dhaka",
    "receiverPhone": "+880 1234-567890",
    "weight": 2.5,
    "status": "delivered",
    "assignedTo": {
      "_id": "64def456...",
      "name": "Delivery Person"
    },
    "createdAt": "2025-01-20T12:00:00.000Z",
    "updatedAt": "2025-01-21T15:30:00.000Z"
  }
}
```

---

### 4. Update Parcel (Admin Only)

**PATCH** `/api/parcels/:id`

**Headers:**
```
Authorization: Bearer <adminAccessToken>
```

**Request Body:**
```json
{
  "status": "delivered",
  "assignedTo": "64def456..."
}
```

**Response:**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Parcel updated successfully",
  "data": {
    "_id": "64xyz789...",
    "status": "delivered",
    "assignedTo": {
      "_id": "64def456...",
      "name": "Delivery Person"
    }
  }
}
```

---

### 5. Delete Parcel (Admin Only)

**DELETE** `/api/parcels/:id`

**Headers:**
```
Authorization: Bearer <adminAccessToken>
```

**Response:**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Parcel deleted",
  "data": null
}
```

---

## 🔑 User Roles

| Role | Permissions |
|------|-------------|
| **Admin** | Full access - manage users, parcels, system settings |
| **Sender** | Create parcels, view own parcels, cancel pending parcels |
| **Receiver** | View incoming parcels, confirm delivery |

---

## 📊 Parcel Status Flow

```
pending → picked → in-transit → delivered
                              ↓
                          cancelled
```

**Status Descriptions:**
- **pending**: Parcel created, awaiting pickup
- **picked**: Parcel picked up by delivery personnel
- **in-transit**: Parcel is on the way to destination
- **delivered**: Parcel successfully delivered
- **cancelled**: Parcel cancelled by sender or admin

---

## 🗂️ Project Structure

```
parcelpro-backend/
├── src/
│   ├── config/
│   │   └── env.ts                 # Environment configuration
│   ├── constants/
│   │   └── user.ts                # Constants (roles, statuses)
│   ├── errorHelpers/
│   │   └── appError.ts            # Custom error class
│   ├── middlewares/
│   │   ├── auth.middleware.ts     # Authentication middleware
│   │   ├── globalError.ts         # Global error handler
│   │   ├── notFound.ts            # 404 handler
│   │   ├── restrictTo.ts          # Role restriction
│   │   └── validRequest.ts        # Validation middleware
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.route.ts
│   │   │   ├── auth.service.ts
│   │   │   └── auth.validation.ts
│   │   ├── user/
│   │   │   ├── user.controller.ts
│   │   │   ├── user.interface.ts
│   │   │   ├── user.model.ts
│   │   │   ├── user.route.ts
│   │   │   ├── user.service.ts
│   │   │   └── user.validation.ts
│   │   └── parcel/
│   │       ├── parcel.controller.ts
│   │       ├── parcel.interface.ts
│   │       ├── parcel.model.ts
│   │       ├── parcel.route.ts
│   │       ├── parcel.service.ts
│   │       └── parcel.validation.ts
│   ├── routes/
│   │   └── index.ts               # Main router
│   ├── utils/
│   │   ├── catchAsync.ts          # Async error wrapper
│   │   ├── jwt.ts                 # JWT utilities
│   │   ├── sendResponse.ts        # Response formatter
│   │   ├── setCookies.ts          # Cookie helper
│   │   └── userToken.ts           # Token generation
│   ├── app.ts                     # Express app setup
│   └── server.ts                  # Server entry point
├── .env                           # Environment variables
├── .gitignore
├── package.json
├── tsconfig.json                  # TypeScript configuration
└── README.md
```

---

## 🧪 Testing the API

### Using Postman/Thunder Client

1. **Import Environment Variables**
   - Create environment with `baseUrl = http://localhost:5000/api`

2. **Test Authentication**
   ```
   POST {{baseUrl}}/auth/register
   POST {{baseUrl}}/auth/login
   ```

3. **Set Authorization Header**
   - Copy `accessToken` from login response
   - Add to headers: `Authorization: Bearer <token>`

4. **Test Protected Routes**
   ```
   GET {{baseUrl}}/users/me
   POST {{baseUrl}}/parcels
   GET {{baseUrl}}/parcels
   ```

---

## 🔒 Security Features

- ✅ **Password Hashing** - bcrypt with salt rounds
- ✅ **JWT Tokens** - Short-lived access + long-lived refresh tokens
- ✅ **Role-Based Access** - Middleware checks user permissions
- ✅ **Input Validation** - Zod schemas prevent invalid data
- ✅ **Error Handling** - No sensitive data in error messages
- ✅ **CORS Protection** - Configured for specific origins
- ✅ **HTTP-Only Cookies** - For token storage (optional)

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot connect to MongoDB"

**Solution:**
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB service (Linux/Mac)
sudo systemctl start mongod

# Or use MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://...
```

### Issue: "JWT Secret not defined"

**Solution:**
```bash
# Make sure .env file has JWT secrets
JWT_ACCESS_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-key
```

### Issue: "Port 5000 already in use"

**Solution:**
```bash
# Change port in .env
PORT=5001

# Or kill process using port 5000
lsof -ti:5000 | xargs kill -9
```

---

## 📦 Dependencies

### Main Dependencies
```json
{
  "express": "^4.18.2",
  "mongoose": "^8.0.0",
  "bcrypt": "^5.1.1",
  "jsonwebtoken": "^9.0.2",
  "zod": "^3.22.4",
  "http-status-codes": "^2.3.0",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1"
}
```

### Dev Dependencies
```json
{
  "typescript": "^5.3.3",
  "@types/node": "^20.10.0",
  "@types/express": "^4.17.21",
  "@types/bcrypt": "^5.0.2",
  "@types/jsonwebtoken": "^9.0.5",
  "ts-node-dev": "^2.0.0"
}
```

---

## 🚀 Deployment

### Deploy to Heroku

```bash
# Login to Heroku
heroku login

# Create app
heroku create parcelpro-api

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your-mongodb-atlas-url
heroku config:set JWT_ACCESS_SECRET=your-secret

# Deploy
git push heroku main
```

### Deploy to Railway/Render

1. Connect GitHub repository
2. Add environment variables in dashboard
3. Deploy automatically

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: jamilhossainrafi@gmail.com


---

## 🙏 Acknowledgments

- Express.js team for the amazing framework
- MongoDB team for the database
- All open-source contributors

---

## 📞 Support

For support, email jamilhossainrafi@gmail.com or join our Slack channel.

---

**⭐ If you found this helpful, please give it a star!**