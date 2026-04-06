# 🏠 Sapno Ka Ghar - Quick Start

## Setup Instructions

### 1. Install Dependencies
```bash
# Frontend dependencies
npm install

# Backend dependencies  
cd backend
npm install
cd ..
```

### 2. Start MongoDB
```bash
mongod
```

### 3. Start Application

#### Option 1: Easy Start (Recommended)
**Windows:**
```bash
start.bat
```

**Mac/Linux:**
```bash
chmod +x start.sh
./start.sh
```

#### Option 2: Manual Start
**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm start
```

### 4. Access Application
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **API Health Check:** http://localhost:5000/api/health

### 5. Seed Database (Optional)
```bash
cd backend
npm run seed
```

## Admin Login
- **Email:** admin@sapnokaghar.com
- **Password:** admin123

## Features
- ✅ User Authentication (Login/Register)
- ✅ Property Listing & Search
- ✅ Property Details
- ✅ Inquiry System
- ✅ User Dashboard
- ✅ Favorites & Search History
- ✅ Premium UI with Tailwind CSS

## API Endpoints
- **Auth:** `/api/auth/*`
- **Properties:** `/api/properties/*`
- **Inquiries:** `/api/inquiries/*`
- **Users:** `/api/users/*`

## Troubleshooting

### Tailwind CSS Error
If you get `@tailwindcss/forms` error:
```bash
npm install @tailwindcss/forms
```

### MongoDB Connection Error
Make sure MongoDB is running:
```bash
mongod
```

### Port Already in Use
Change ports in:
- Frontend: `package.json` (start script)
- Backend: `backend/.env` (PORT variable)

## Development Commands
```bash
# Frontend only
npm start

# Backend only
cd backend && npm run dev

# Both together
npm run dev
```

Happy coding! 🏠✨
