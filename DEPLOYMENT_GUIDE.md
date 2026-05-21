# ChefUI Backend Architecture & Deployment Guide

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (chefuinc.com)                  │
│              React/Vue/Angular Application                  │
└────────────────────────┬────────────────────────────────────┘
                         │
                   HTTPS/JSON
                         │
         ┌───────────────┴───────────────┐
         │                               │
         ▼                               ▼
  ┌─────────────────┐         ┌──────────────────────┐
  │  Firebase Auth  │         │  NestJS Backend API  │
  │                 │         │  (api.chefuinc.com) │
  │  - JWT Tokens   │         │                      │
  │  - User Mgmt    │         │  - Auth Guard        │
  └────────┬────────┘         │  - Course CRUD       │
           │                  │  - Search            │
           └──────────────────┤  - Error Handling    │
                              │  - CORS              │
                              └──────────┬───────────┘
                                         │
                              ┌──────────┴──────────┐
                              │                     │
                         HTTPS/gRPC            HTTPS/gRPC
                              │                     │
                         ┌────▼────┐         ┌──────▼──────┐
                         │Firebase  │         │   Firebase  │
                         │  Auth    │         │  Firestore  │
                         │          │         │             │
                         │  Users   │         │  - Courses  │
                         │  Tokens  │         │  - Data     │
                         └──────────┘         └─────────────┘
```

## Directory Structure

```
nest/
├── src/
│   ├── config/
│   │   ├── firebase.config.ts       # Firebase initialization
│   │   └── config.ts                # Environment config
│   ├── firebase/
│   │   └── firebase.module.ts       # Firebase provider module
│   ├── auth/
│   │   ├── auth.module.ts           # Auth module
│   │   ├── auth.service.ts          # Auth business logic
│   │   ├── auth.controller.ts       # Auth endpoints
│   │   └── firebase-auth.guard.ts   # JWT guard
│   ├── courses/
│   │   ├── courses.module.ts        # Courses module
│   │   ├── courses.service.ts       # Courses business logic
│   │   └── courses.controller.ts    # Courses endpoints
│   ├── app.module.ts                # Main app module
│   ├── app.service.ts               # Health check service
│   ├── app.controller.ts            # Main controller
│   └── main.ts                      # Entry point
├── test/
│   └── app.e2e-spec.ts              # E2E tests
├── .env.example                     # Environment template
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
└── README.md                        # Project info
```

## Deployment Options

### Option 1: Google Cloud Run (Recommended)

**Pros:**
- Serverless, auto-scaling
- Direct Firebase integration
- Pay per use
- Easy containerization

**Steps:**

1. Create Dockerfile:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["node", "dist/main"]
```

2. Create .dockerignore:
```
node_modules
dist
.env
.git
```

3. Deploy:
```bash
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
gcloud run deploy chef-backend \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars "FIREBASE_PROJECT_ID=your-id,FRONTEND_URL=https://chefuinc.com"
```

### Option 2: AWS EC2 / ECS

**Pros:**
- Full control
- Scalable
- Load balancing available

**Steps:**

1. Push image to ECR
2. Create ECS task definition
3. Set environment variables
4. Configure load balancer
5. Point domain to load balancer

### Option 3: Heroku

**Pros:**
- Quick setup
- Built-in scaling
- Git integration

**Steps:**

```bash
heroku create chef-backend
heroku config:set FIREBASE_PROJECT_ID=your-id
heroku config:set FIREBASE_PRIVATE_KEY="..."
heroku config:set FIREBASE_CLIENT_EMAIL="..."
heroku config:set FRONTEND_URL=https://chefuinc.com
git push heroku main
```

### Option 4: DigitalOcean App Platform

**Pros:**
- Affordable
- Docker-friendly
- Simple dashboard

**Steps:**

1. Connect GitHub repo
2. Set build command: `npm run build`
3. Set run command: `node dist/main`
4. Add environment variables
5. Deploy

---

## Environment Configuration

### Production (.env)

```env
PORT=3000
NODE_ENV=production
FRONTEND_URL=https://chefuinc.com

FIREBASE_PROJECT_ID=chefui-prod-12345
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@chefui-prod-12345.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY=-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----\n
```

### Development (.env.local)

```env
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:3001

FIREBASE_PROJECT_ID=chefui-dev-67890
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-yyyyy@chefui-dev-67890.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY=-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----\n
```

---

## Firebase Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create new project: "ChefUI"
3. Enable Firestore Database
4. Enable Authentication

### 2. Create Service Account

1. Project Settings → Service Accounts
2. Generate new private key
3. Copy credentials:
   - Project ID
   - Private Key
   - Client Email

### 3. Setup Firestore

Create collection structure:

```
collections/
├── courses/
│   ├── doc_id_1
│   │   ├── title: "Advanced Pastry"
│   │   ├── description: "..."
│   │   ├── instructor: "Chef Jean"
│   │   ├── duration: 8
│   │   ├── level: "advanced"
│   │   ├── price: 299.99
│   │   ├── createdAt: timestamp
│   │   └── updatedAt: timestamp
│   └── doc_id_2
│       └── ...
└── enrollments/ (optional)
    ├── enrollment_id_1
    │   ├── userId: "user123"
    │   ├── courseId: "course123"
    │   ├── enrolledAt: timestamp
    │   └── progress: 45
    └── ...
```

### 4. Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public read access to courses
    match /courses/{document=**} {
      allow read;
      allow create, update, delete: if request.auth != null;
    }
    
    // Private enrollments
    match /enrollments/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth != null;
    }
  }
}
```

---

## Monitoring & Logging

### Add Logging Service

```bash
npm install winston
npm install --save-dev @types/express
```

Create `src/common/logger.ts`:

```typescript
import { Injectable } from '@nestjs/common';
import * as winston from 'winston';

@Injectable()
export class LoggerService {
  private logger: winston.Logger;

  constructor() {
    this.logger = winston.createLogger({
      level: 'info',
      format: winston.format.json(),
      transports: [
        new winston.transports.File({ filename: 'error.log', level: 'error' }),
        new winston.transports.File({ filename: 'combined.log' }),
      ],
    });
  }

  log(message: string, data?: any) {
    this.logger.info(message, data);
  }

  error(message: string, error?: any) {
    this.logger.error(message, error);
  }
}
```

### Cloud Monitoring (Google Cloud)

```bash
npm install @google-cloud/logging
```

---

## Performance Optimization

### 1. Database Indexing

In Firestore Console, create composite indexes:

```
Collection: courses
Indexes:
- level (Ascending)
- instructor (Ascending)
- createdAt (Descending)
```

### 2. Caching

```typescript
npm install @nestjs/cache-manager cache-manager
```

Add to `app.module.ts`:

```typescript
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    CacheModule.register({
      isGlobal: true,
      ttl: 5 * 60 * 1000, // 5 minutes
    }),
  ],
})
export class AppModule {}
```

### 3. Rate Limiting

```bash
npm install @nestjs/throttler
```

---

## Testing

### Unit Tests

```bash
npm run test
```

Example test file: `src/auth/auth.service.spec.ts`

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthService],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
```

### E2E Tests

```bash
npm run test:e2e
```

### Load Testing

```bash
npm install -g artillery

# Create load test config
artillery quick --count 100 --num 1000 https://api.chefuinc.com/courses
```

---

## Domain Configuration

### Set up api.chefuinc.com

1. **DNS Configuration:**
   - Add CNAME record pointing to your hosting provider
   - Example: `api.chefuinc.com CNAME -> your-app.run.app`

2. **SSL Certificate:**
   - Most platforms provide automatic SSL
   - Or use Let's Encrypt

3. **API Gateway (Optional):**
   - Add rate limiting
   - Add WAF rules
   - Monitor traffic

---

## Scaling Strategy

### Horizontal Scaling

1. **Load Balancer:**
   - Distribute traffic across instances
   - Health checks
   - Auto-scaling

2. **Database Scaling:**
   - Firestore auto-scales
   - Set read/write limits
   - Monitor usage

### Vertical Scaling

- Increase instance size/memory
- Optimize code
- Add caching

---

## Troubleshooting

### Firebase Connection Issues

```bash
# Check credentials
echo $FIREBASE_PROJECT_ID
echo $FIREBASE_CLIENT_EMAIL

# Test Firebase
npm run test:auth
```

### CORS Issues

Check `main.ts` CORS configuration matches frontend URL.

### Token Verification Errors

1. Verify token is valid
2. Check token hasn't expired
3. Ensure Firebase project ID matches

---

## Security Best Practices

✅ Use HTTPS only
✅ Validate all inputs
✅ Store secrets in environment variables
✅ Use Firebase security rules
✅ Implement rate limiting
✅ Log suspicious activity
✅ Keep dependencies updated
✅ Use TypeScript for type safety

---

## Maintenance

### Regular Tasks

- [ ] Update dependencies: `npm audit fix`
- [ ] Review logs daily
- [ ] Monitor Firestore usage
- [ ] Backup data
- [ ] Update security rules
- [ ] Test disaster recovery

### Monitoring Dashboard

Create a simple dashboard to monitor:
- API response times
- Error rates
- Firebase usage
- User counts
- Revenue (if applicable)

---

## Support & Documentation

- [NestJS Docs](https://docs.nestjs.com)
- [Firebase Docs](https://firebase.google.com/docs)
- [Google Cloud Run](https://cloud.google.com/run)
- [Project README](./BACKEND_SETUP.md)
- [API Documentation](./API_DOCUMENTATION.md)
