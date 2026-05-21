# Firebase Backend API Setup

This NestJS backend is designed to work with a frontend at `api.chefuinc.com`. It provides Firebase authentication and Firestore course management APIs.

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
PORT=3000
NODE_ENV=development
FRONTEND_URL=https://chefuinc.com

# Firebase Admin SDK Credentials
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----\n
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxx@your-project-id.iam.gserviceaccount.com
```

**Important:** The `FIREBASE_PRIVATE_KEY` should be a multiline string with `\n` escaped properly.

## Installation

```bash
npm install
```

## Running the Application

### Development
```bash
npm run start:dev
```

### Production
```bash
npm run build
npm run start:prod
```

## API Endpoints

### Authentication Endpoints

- **POST** `/auth/verify-token` - Verify Firebase ID token
  ```json
  {
    "token": "id_token_from_firebase"
  }
  ```

- **POST** `/auth/verify-email` - Check if email exists
  ```json
  {
    "email": "user@example.com"
  }
  ```

- **POST** `/auth/revoke-tokens` - Revoke user refresh tokens
  ```json
  {
    "uid": "user_id"
  }
  ```

- **POST** `/auth/create-custom-token` - Create custom Firebase token
  ```json
  {
    "uid": "user_id"
  }
  ```

- **GET** `/auth/me` - Get current authenticated user (requires Authorization header)

### Courses Endpoints

- **GET** `/courses` - Get all courses
- **GET** `/courses/:id` - Get specific course
- **GET** `/courses/search?q=keyword` - Search courses
- **GET** `/courses/level/:level` - Get courses by level (beginner, intermediate, advanced)
- **GET** `/courses/instructor/:instructor` - Get courses by instructor
- **POST** `/courses` - Create new course (requires authentication)
- **PUT** `/courses/:id` - Update course (requires authentication)
- **DELETE** `/courses/:id` - Delete course (requires authentication)

### Course Object Example

```json
{
  "id": "course_id",
  "title": "Advanced Pastry Making",
  "description": "Learn advanced pastry techniques",
  "instructor": "Chef John",
  "duration": 8,
  "level": "advanced",
  "price": 299.99,
  "createdAt": "2024-01-01T10:00:00Z",
  "updatedAt": "2024-01-01T10:00:00Z"
}
```

## Authentication

For protected endpoints, include the Authorization header with the Firebase ID token:

```
Authorization: Bearer <firebase_id_token>
```

## CORS Configuration

The API allows requests from:
- Development: `http://localhost:3001`
- Production: `https://chefuinc.com` (or value of `FRONTEND_URL` env var)

## Firebase Firestore Setup

### Collection Structure

Create a `courses` collection in Firestore with the following fields:

```
courses/
├── course_1/
│   ├── title: string
│   ├── description: string
│   ├── instructor: string
│   ├── duration: number
│   ├── level: string
│   ├── price: number (optional)
│   ├── createdAt: timestamp
│   └── updatedAt: timestamp
└── course_2/
    └── ...
```

### Firestore Security Rules (Example)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow anyone to read courses
    match /courses/{document=**} {
      allow read;
      allow write: if request.auth != null;
    }
  }
}
```

## Deployment

### Deploy to Google Cloud Run

```bash
npm run build
gcloud run deploy chef-backend --source .
```

### Deploy to Heroku

```bash
heroku create chef-backend
git push heroku main
```

## Development

### Running Tests

```bash
npm run test
npm run test:e2e
npm run test:cov
```

### Linting & Formatting

```bash
npm run lint
npm run format
```

## Key Features

✅ Firebase Admin SDK integration  
✅ ID token verification with custom auth guard  
✅ Firestore CRUD operations for courses  
✅ Search functionality  
✅ CORS configured for frontend access  
✅ Error handling and logging  
✅ TypeScript support  
✅ Modular architecture  

## Next Steps

1. Set up Firebase project and download service account credentials
2. Configure environment variables
3. Set up Firestore collections and security rules
4. Install dependencies: `npm install`
5. Run in development: `npm run start:dev`
6. Deploy backend to api.chefuinc.com
