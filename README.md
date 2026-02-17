# Antigravity Chat Pro

A full-stack Real Time Chat Application built with MERN stack (MongoDB, Express, React, Node.js).

## Features
- Authentication (Login/Signup)
- Real-time messaging with Socket.io
- One-on-One Chat
- Group Chat (Create, Leave, Add/Remove users)
- Real-time typing indicators
- Notifications
- Profile management
- Responsive Design with Tailwind CSS

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Real-Time**: Socket.io

## Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd antigravity-chat-pro
```

### 2. Install Dependencies
**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### 3. Environment Variables
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```

### 4. Run the App
**Backend:**
```bash
cd server
npm run dev
```

**Frontend:**
```bash
cd client
npm run dev
```

## Folder Structure
- `client/`: React frontend
- `server/`: Node.js backend
  - `controllers/`: API controllers
  - `models/`: Mongoose models
  - `routes/`: API routes
  - `middleware/`: Auth and Error middleware
  - `config/`: DB and Token config

## Deployment
- **Frontend**: Vercel
- **Backend**: Render
