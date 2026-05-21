# ChefUI Backend - Architecture Visualization

## System Architecture Flow

```
┌──────────────────────────────────────────────────────────────────────┐
│                          FRONTEND LAYER                              │
│                    (chefuinc.com - React/Vue/etc)                   │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                   Client Application                         │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │  │
│  │  │ Auth Service │  │ Course List  │  │ Search & Filter  │  │  │
│  │  └──────────────┘  └──────────────┘  └──────────────────┘  │  │
│  └──────────────────────────────────────────────────────────────┘  │
└────────────────────────────────┬─────────────────────────────────────┘
                                 │
                    HTTPS/REST API (Port 443)
                    Authorization: Bearer {token}
                                 │
┌────────────────────────────────▼─────────────────────────────────────┐
│                    BACKEND LAYER (api.chefuinc.com)                  │
│                    NestJS Application (Port 3000)                    │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    API Gateway / Router                      │  │
│  │  Routes incoming requests to appropriate controllers         │  │
│  └────────────────┬─────────────────────────┬────────────────────┘  │
│                   │                         │                       │
│    ┌──────────────▼──────┐    ┌─────────────▼────────────────┐     │
│    │   AUTH CONTROLLER   │    │  COURSES CONTROLLER         │     │
│    │                     │    │                             │     │
│    │ • verify-token      │    │ • GET all courses           │     │
│    │ • verify-email      │    │ • GET course by ID          │     │
│    │ • create-custom     │    │ • POST create course        │     │
│    │ • revoke-tokens     │    │ • PUT update course         │     │
│    │ • GET me            │    │ • DELETE course             │     │
│    └─────────┬──────────┘    │ • Search courses            │     │
│              │               │ • Filter by level           │     │
│              │               │ • Filter by instructor      │     │
│              │               └────────────┬────────────────┘     │
│              │                            │                       │
│    ┌─────────▼──────────────┐  ┌─────────▼────────────────────┐ │
│    │   AuthService          │  │   CoursesService            │ │
│    │                        │  │                             │ │
│    │ • Token verification   │  │ • Firestore queries         │ │
│    │ • Email validation     │  │ • CRUD operations           │ │
│    │ • Token management     │  │ • Search & filter logic     │ │
│    │ • User authentication  │  │ • Data transformation       │ │
│    └─────────┬──────────────┘  └────────────┬────────────────┘ │
│              │                              │                   │
│    ┌─────────▼──────────────────────────────▼────────────┐     │
│    │          FirebaseAuthGuard                          │     │
│    │  (JWT Verification for Protected Routes)           │     │
│    └─────────┬────────────────────────────────────────────┘     │
│              │                                                   │
│    ┌─────────▼─────────────────────────────────────────┐        │
│    │          Firebase Module                          │        │
│    │  (Admin SDK Initialization & Management)         │        │
│    └─────────┬──────────────────────┬──────────────────┘        │
└─────────────────┼──────────────────────┼────────────────────────┘
                  │                      │
        ┌─────────▼──────┐    ┌──────────▼──────┐
        │ Firebase Auth  │    │    Firestore    │
        │ (Cloud)        │    │    Database     │
        │                │    │    (Cloud)      │
        │ • JWT tokens   │    │                 │
        │ • User mgmt    │    │ • Courses data  │
        │ • ID tokens    │    │ • Collections   │
        │ • Session mgmt │    │ • Queries       │
        └────────────────┘    └─────────────────┘
```

---

## Request Flow Example

### 1. Get All Courses (Public)

```
Client Request
    │
    ├─ GET /courses
    │  Headers: (none required)
    │
    ▼
┌─────────────────────────────────────┐
│ Router matches GET /courses         │
└────────────────┬────────────────────┘
                 │
                 ▼
        ┌────────────────────┐
        │ CoursesController  │
        │ getAllCourses()    │
        └────────────────────┘
                 │
                 ▼
        ┌────────────────────┐
        │ CoursesService     │
        │ getAllCourses()    │
        └────────────────────┘
                 │
                 ▼
        ┌────────────────────┐
        │ Firestore          │
        │ Query: collection  │
        │ ("courses")        │
        └────────────────────┘
                 │
                 ▼
        ┌────────────────────┐
        │ Transform docs to  │
        │ Course[] array     │
        └────────────────────┘
                 │
                 ▼
    Client Response
    {
      "success": true,
      "data": [
        {
          "id": "course-001",
          "title": "...",
          ...
        },
        ...
      ]
    }
```

### 2. Create Course (Protected)

```
Client Request with Token
    │
    ├─ POST /courses
    │  Headers: 
    │    Authorization: Bearer eyJhbGciOiJS...
    │    Content-Type: application/json
    │  Body: {
    │    title: "...",
    │    ...
    │  }
    │
    ▼
┌──────────────────────────────────────┐
│ Router matches POST /courses         │
│ Applies FirebaseAuthGuard            │
└──────────────────┬───────────────────┘
                   │
                   ▼
        ┌────────────────────────┐
        │ FirebaseAuthGuard      │
        │ Extract & verify token │
        │ using Firebase Admin   │
        └────────┬───────────────┘
                 │
         (Token Valid?)
         │            │
    Yes  │            │ No
         ▼            ▼
    Continue    Return 401 Error
         │
         ▼
┌──────────────────────────────────────┐
│ CoursesController                    │
│ createCourse(courseData)             │
└──────────────────┬───────────────────┘
                   │
                   ▼
        ┌────────────────────┐
        │ CoursesService     │
        │ createCourse()     │
        │ • Validate data    │
        │ • Add timestamps   │
        └────────────────────┘
                   │
                   ▼
        ┌────────────────────┐
        │ Firestore          │
        │ Add document to    │
        │ courses collection │
        └────────────────────┘
                   │
                   ▼
    Client Response
    {
      "success": true,
      "data": {
        "id": "new-course-id",
        ...
      }
    }
```

---

## Module Dependency Diagram

```
┌─────────────────────────────────────────────────────┐
│                 AppModule (Root)                    │
│  (Combines all sub-modules)                         │
└────────────────┬────────────────┬───────────────────┘
                 │                │
        ┌────────▼────────┐  ┌────▼──────────────┐
        │ FirebaseModule  │  │ AuthModule        │
        │                 │  │                   │
        │ Provides:       │  │ Depends on:       │
        │ • Admin SDK     │  │ • FirebaseModule  │
        │ • Firebase App  │  │                   │
        │                 │  │ Exports:          │
        │                 │  │ • AuthService     │
        │                 │  │ • AuthGuard       │
        └────────┬────────┘  └────┬──────────────┘
                 │                │
                 │    ┌───────────┘
                 │    │
                 │    └──────────────────┐
                 │                       │
        ┌────────▼────────────────────────▼─────┐
        │ CoursesModule                         │
        │                                       │
        │ Depends on:                           │
        │ • FirebaseModule                      │
        │                                       │
        │ Exports:                              │
        │ • CoursesService                      │
        │ • CoursesController                   │
        └───────────────────────────────────────┘
```

---

## Data Flow - Course Creation

```
Frontend                Backend                    Firebase

User fills               │                         │
form and                │                         │
submits                 │                         │
  │                     │                         │
  │  POST /courses      │                         │
  │  Authorization: ... │                         │
  │  {course data}      │                         │
  ├────────────────────>│                         │
  │                     │ Verify JWT              │
  │                     ├─────────────────────────>
  │                     │                         │ Validate token
  │                     │<─────────────────────────┤ Return user
  │                     │                         │
  │                     │ Validate data           │
  │                     │ (service logic)         │
  │                     │                         │
  │                     │ Create Firestore doc    │
  │                     ├────────────────────────>
  │                     │                         │ Add to courses
  │                     │                         │ collection
  │                     │<────────────────────────┤ Return doc ID
  │                     │                         │
  │ 200 OK              │                         │
  │ {id, ...course}     │                         │
  |<────────────────────┤                         │
  │                     │                         │
  │ Display success     │                         │
  │ Redirect to        │                         │
  │ courses list       │                         │
```

---

## Environment Configuration Impact

```
Development (.env.local)
├─ PORT: 3000
├─ NODE_ENV: development  
├─ FRONTEND_URL: http://localhost:3001
│  └─ CORS allows local frontend
└─ FIREBASE_PROJECT_ID: dev-project
   └─ Uses dev Firestore data

Production (.env)
├─ PORT: 3000 (or platform default)
├─ NODE_ENV: production
├─ FRONTEND_URL: https://chefuinc.com
│  └─ CORS allows production frontend
└─ FIREBASE_PROJECT_ID: prod-project
   └─ Uses production Firestore data
```

---

## Error Handling Flow

```
Request comes in
    │
    ▼
Try to process request
    │
    ├─ Success ──> Return 200 + Data
    │
    └─ Error
        │
        ├─ Validation Error
        │  └─> Catch in Controller
        │      └─> Return 400 + Error message
        │
        ├─ Authentication Error
        │  └─> Catch in Guard
        │      └─> Return 401 + "Unauthorized"
        │
        ├─ Firebase Error
        │  └─> Catch in Service
        │      └─> Return 500 + Error message
        │
        └─ Unknown Error
           └─> Global Error Handler
               └─> Return 500 + Generic message
```

---

## Performance Considerations

```
Request Optimization
│
├─ Database Indexing
│  ├─ courses collection
│  │  ├─ level (ascending)
│  │  ├─ instructor (ascending)
│  │  └─ createdAt (descending)
│
├─ Caching Strategy
│  ├─ Course list (5 min TTL)
│  ├─ Single course (10 min TTL)
│  └─ Search results (2 min TTL)
│
├─ Query Optimization
│  ├─ Limit results
│  ├─ Use indexes
│  └─ Batch operations
│
└─ Response Optimization
   ├─ Gzip compression
   ├─ Field selection
   └─ Pagination
```

---

## Security Layers

```
Incoming Request
    │
    ▼
┌─────────────────────────────────────┐
│ 1. HTTPS/TLS Encryption             │
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│ 2. CORS Validation                  │
│ (Check origin domain)               │
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│ 3. Input Validation                 │
│ (Check request data)                │
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│ 4. JWT/Token Verification (if req)  │
│ (Verify Firebase token)             │
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│ 5. Authorization Check              │
│ (Verify user permissions)           │
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│ 6. Rate Limiting                    │
│ (Prevent abuse)                     │
└────────────────┬────────────────────┘
                 │
                 ▼
    Request Processed Safely
```

---

This architecture ensures:
✅ Scalability through serverless Firebase
✅ Security through JWT verification
✅ Performance through caching & indexing
✅ Reliability through error handling
✅ Maintainability through modular design
