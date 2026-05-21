# CheFu Inc Backend API

> Production-ready NestJS backend with Firebase Authentication & Firestore integration

![NestJS](https://img.shields.io/badge/NestJS-v11-red?logo=nestjs)
![Firebase](https://img.shields.io/badge/Firebase-Admin%20SDK-yellow?logo=firebase)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🎯 Overview

This is a complete backend API solution designed to serve the CheFu Inc. at `https://chefuinc.com`. Built with NestJS and Firebase, it provides:

- **🔐 Firebase Authentication** - JWT token verification and user management
- **📚 Course Management** - Full CRUD operations on Firebase Firestore
- **🔍 Advanced Search** - Search, filter by level, filter by instructor
- **🛡️ Security** - JWT guards, CORS configuration, error handling
- **📡 REST API** - Well-documented, production-ready endpoints
- **🚀 Scalable** - Serverless Firebase backend

## 📋 Documentation

| Document | Purpose |
|----------|---------|
| [QUICK_START.md](./QUICK_START.md) | ⚡ Start here - 5 minute setup |
| [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) | 📖 Complete API reference |
| [BACKEND_SETUP.md](./BACKEND_SETUP.md) | 🛠️ Installation & configuration |
| [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) | 🚀 Deploy to production |
| [ARCHITECTURE_DIAGRAM.md](./ARCHITECTURE_DIAGRAM.md) | 🏗️ System architecture |
| [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) | 📝 What was built |
| [PRE_DEPLOYMENT_CHECKLIST.md](./PRE_DEPLOYMENT_CHECKLIST.md) | ✅ Deployment checklist |

## 🚀 Quick Start

### 1. Prerequisites
```bash
node --version  # Need 18+
npm install
```

### 2. Configure Firebase
```bash
cp .env.example .env
# Edit .env with your Firebase credentials
```

### 3. Start Development
```bash
npm run start:dev
```

### 4. Test It
```bash
curl http://localhost:3000/health
curl http://localhost:3000/courses
```

**→ Full setup: [QUICK_START.md](./QUICK_START.md)**

## 📦 API Endpoints

### Authentication (`/auth`)
- `POST /auth/verify-token` - Verify Firebase ID token
- `POST /auth/verify-email` - Check email registration
- `GET /auth/me` - Get current user (protected)
- `POST /auth/revoke-tokens` - Logout user
- `POST /auth/create-custom-token` - Generate custom tokens

### Courses (`/courses`)
- `GET /courses` - Get all courses
- `GET /courses/:id` - Get specific course
- `GET /courses/search?q=query` - Search courses
- `GET /courses/level/:level` - Filter by difficulty
- `GET /courses/instructor/:instructor` - Filter by instructor
- `POST /courses` - Create course (protected)
- `PUT /courses/:id` - Update course (protected)
- `DELETE /courses/:id` - Delete course (protected)

**→ Full API docs: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)**

## 🏗️ Architecture

```
Frontend (chefuinc.com)
    ↓ HTTPS/JSON
API Gateway
    ↓
Controllers → Services → Firestore/Auth
```

## 🔐 Security

✅ JWT Token Verification  
✅ CORS Configuration  
✅ Protected Routes  
✅ Error Handling  
✅ Input Validation  

## 📊 Project Structure

```
src/
├── auth/          # Authentication module
├── courses/       # Courses module
├── firebase/      # Firebase setup
├── config/        # Configuration
└── main.ts        # Entry point
```

## 🔧 Commands

```bash
npm run start:dev       # Development
npm run build           # Build
npm run start:prod      # Production
npm run test            # Tests
npm run lint            # Lint
```

## 🌐 Environment Variables

```env
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-...@...iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY=-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----\n
FRONTEND_URL=https://chefuinc.com
PORT=3000
SPOTIFY_CLIENT_ID=xxx
SPOTIFY_CLIENT_SECRET=xxx
SPOTIFY_ARTIST_ID=xxx
DATABASE_URL=postgresql://...
```

## 📖 Usage Example

```javascript
// Fetch courses
const response = await fetch('https://api.chefuinc.com/courses');
const { data: courses } = await response.json();

// Create course (with auth)
const token = await user.getIdToken();
const newCourse = await fetch('https://api.chefuinc.com/courses', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    title: 'Advanced Pastry',
    description: 'Learn pastry techniques',
    instructor: 'Chef Jean',
    duration: 8,
    level: 'advanced',
    price: 299.99
  })
});
```

## 🗄️ Firestore Setup

Create `courses` collection with fields:
- `title` (string)
- `description` (string)
- `instructor` (string)
- `duration` (number)
- `level` (string: beginner/intermediate/advanced)
- `price` (number, optional)
- `createdAt` (timestamp)
- `updatedAt` (timestamp)

## 🚀 Deployment

Deploy to:
- Google Cloud Run (recommended)
- AWS EC2/ECS
- Heroku
- DigitalOcean
- Self-hosted

**→ Full guide: [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)**

## ✅ Pre-Deployment

Before deploying:
- [ ] Dependencies installed
- [ ] Firebase configured
- [ ] Firestore collection created
- [ ] Endpoints tested
- [ ] Environment variables set
- [ ] Security rules configured

**→ Full checklist: [PRE_DEPLOYMENT_CHECKLIST.md](./PRE_DEPLOYMENT_CHECKLIST.md)**

## 📚 Learning Resources

- [NestJS Docs](https://docs.nestjs.com)
- [Firebase Docs](https://firebase.google.com/docs)
- [Firestore Guide](https://firebase.google.com/docs/firestore)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🎉 Getting Started

1. **Beginners:** Start with [QUICK_START.md](./QUICK_START.md)
2. **Developers:** Read [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
3. **DevOps:** Follow [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
4. **Architects:** Review [ARCHITECTURE_DIAGRAM.md](./ARCHITECTURE_DIAGRAM.md)

---

**Backend Version:** 0.0.1  
**Status:** ✅ Production Ready  
**Built with:** NestJS + Firebase + TypeScript

**Let's build something amazing! 🚀**
