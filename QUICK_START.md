# Quick Start Guide

Get the ChefUI backend running in 5 minutes!

## Prerequisites

- Node.js 18+
- Firebase project
- npm or yarn

## Step 1: Install Dependencies

```bash
cd nest
npm install
```

## Step 2: Get Firebase Credentials

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Go to Project Settings → Service Accounts
4. Click "Generate New Private Key"
5. Copy these values:
   - Project ID
   - Private Key
   - Client Email

## Step 3: Configure Environment

```bash
# Copy template
cp .env.example .env

# Edit .env with your Firebase credentials
# Important: Escape newlines in FIREBASE_PRIVATE_KEY like: -----BEGIN RSA PRIVATE KEY-----\nMIIEp...\n-----END RSA PRIVATE KEY-----\n
```

Example `.env`:
```
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:3001
FIREBASE_PROJECT_ID=my-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@my-project-id.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY=-----BEGIN RSA PRIVATE KEY-----\nMIIEpAIB...\n-----END RSA PRIVATE KEY-----\n
```

## Step 4: Setup Firestore Collection

1. Open Firebase Console
2. Go to Firestore Database
3. Create collection named `courses`
4. Add sample courses with fields:
   - `title` (string)
   - `description` (string)
   - `instructor` (string)
   - `duration` (number)
   - `level` (string: beginner/intermediate/advanced)
   - `price` (number, optional)

## Step 5: Start the Server

### Development Mode
```bash
npm run start:dev
```

Output should show:
```
[Nest] 1234  - 01/15/2024, 10:30:00 AM     LOG [NestFactory] Starting Nest application...
[Nest] 1234  - 01/15/2024, 10:30:01 AM     LOG [InstanceLoader] AppModule dependencies initialized
🚀 Backend running on port 3000
```

### Production Mode
```bash
npm run build
npm run start:prod
```

## Step 6: Test the API

### Health Check
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "healthy",
  "message": "Backend is running and Firebase is connected",
  "firebase": {
    "connected": true,
    "projectId": "my-project-id"
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Get All Courses
```bash
curl http://localhost:3000/courses
```

### Search Courses
```bash
curl "http://localhost:3000/courses/search?q=pastry"
```

## Step 7: Frontend Integration

### In Your React/Vue App

```javascript
// Example: Fetch courses
const fetchCourses = async () => {
  const token = await user.getIdToken(); // From Firebase
  
  const response = await fetch('http://localhost:3000/courses', {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  const data = await response.json();
  console.log(data.data); // Array of courses
};

// Example: Create course
const createCourse = async (courseData) => {
  const token = await user.getIdToken();
  
  const response = await fetch('http://localhost:3000/courses', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(courseData)
  });
  
  return response.json();
};
```

## Common Issues

### "Cannot find module 'firebase-admin'"
```bash
npm install firebase-admin
```

### "FIREBASE_PROJECT_ID is not set"
- Check `.env` file exists and has values
- Verify environment variables are loaded

### CORS Error from Frontend
- Update `FRONTEND_URL` in `.env`
- Example: `FRONTEND_URL=http://localhost:3001`

### Token Verification Failed
- Check token is from correct Firebase project
- Ensure token hasn't expired
- Verify Firebase credentials are correct

## Next Steps

✅ [Full API Documentation](./API_DOCUMENTATION.md)
✅ [Deployment Guide](./DEPLOYMENT_GUIDE.md)
✅ [Backend Setup](./BACKEND_SETUP.md)

## Project Structure

```
src/
├── auth/              # Authentication endpoints & guards
├── courses/           # Course CRUD endpoints
├── firebase/          # Firebase initialization
├── config/            # Configuration
├── app.module.ts      # Main module
└── main.ts           # Entry point
```

## Available Commands

```bash
# Development
npm run start:dev      # Watch mode
npm run start:debug    # Debug mode

# Production
npm run build          # Compile TypeScript
npm run start:prod     # Run compiled code

# Testing
npm run test           # Run unit tests
npm run test:watch     # Watch mode
npm run test:cov       # Coverage report
npm run test:e2e       # E2E tests

# Code Quality
npm run lint           # Run ESLint
npm run format         # Format with Prettier
```

## Environment Variables Reference

| Variable | Required | Example |
|----------|----------|---------|
| PORT | No | 3000 |
| NODE_ENV | No | development |
| FRONTEND_URL | No | http://localhost:3001 |
| FIREBASE_PROJECT_ID | Yes | my-project-123 |
| FIREBASE_CLIENT_EMAIL | Yes | firebase-adminsdk...@...iam.gserviceaccount.com |
| FIREBASE_PRIVATE_KEY | Yes | -----BEGIN RSA PRIVATE KEY-----... |

## Support

Need help? Check:
1. [Firebase Documentation](https://firebase.google.com/docs)
2. [NestJS Documentation](https://docs.nestjs.com)
3. [API Documentation](./API_DOCUMENTATION.md)

---

**Happy coding! 🚀**
