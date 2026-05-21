# ChefUI Backend API Documentation

## Overview

This is the backend API for ChefUI, built with NestJS and integrated with Firebase for authentication and Firestore for course data management.

**API Base URL:** `https://api.chefuinc.com`

## Table of Contents

1. [Authentication](#authentication)
2. [Auth Endpoints](#auth-endpoints)
3. [Courses Endpoints](#courses-endpoints)
4. [Error Handling](#error-handling)
5. [Rate Limiting](#rate-limiting)
6. [Examples](#examples)

## Authentication

### Token Format

Firebase uses JWT tokens for authentication. Clients must:

1. Authenticate with Firebase (client-side)
2. Get ID token from Firebase
3. Include token in API requests

### Headers

```
Content-Type: application/json
Authorization: Bearer {firebase_id_token}
```

---

## Auth Endpoints

### 1. Verify Token

**Endpoint:** `POST /auth/verify-token`

Verify that a Firebase ID token is valid.

**Request Body:**
```json
{
  "token": "eyJhbGciOiJSUzI1NiIsImtpZCI6IjIyMjQ0YTlmMTQ3YTk3ZWU..."
}
```

**Response (Success):**
```json
{
  "success": true,
  "user": {
    "uid": "user-123",
    "email": "user@example.com",
    "emailVerified": true
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "error": "Token verification failed: Token expired"
}
```

---

### 2. Verify Email

**Endpoint:** `POST /auth/verify-email`

Check if an email is registered in Firebase.

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response (Success):**
```json
{
  "success": true,
  "user": {
    "uid": "user-123",
    "email": "user@example.com",
    "emailVerified": true
  }
}
```

---

### 3. Get Current User

**Endpoint:** `GET /auth/me`

Get information about the authenticated user.

**Headers Required:**
```
Authorization: Bearer {firebase_id_token}
```

**Response (Success):**
```json
{
  "success": true,
  "user": {
    "uid": "user-123",
    "email": "user@example.com",
    "emailVerified": true,
    "email_verified": true,
    "iat": 1620000000,
    "exp": 1620003600
  }
}
```

---

### 4. Revoke Tokens

**Endpoint:** `POST /auth/revoke-tokens`

Revoke all refresh tokens for a user (logs them out everywhere).

**Request Body:**
```json
{
  "uid": "user-123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Refresh tokens revoked"
}
```

---

### 5. Create Custom Token

**Endpoint:** `POST /auth/create-custom-token`

Create a custom Firebase authentication token.

**Request Body:**
```json
{
  "uid": "user-123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "customToken": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## Courses Endpoints

### 1. Get All Courses

**Endpoint:** `GET /courses`

Retrieve all available courses.

**Query Parameters:**
- None

**Response (Success):**
```json
{
  "success": true,
  "data": [
    {
      "id": "course-001",
      "title": "Advanced Pastry Making",
      "description": "Master French pastry techniques",
      "instructor": "Chef Jean Pierre",
      "duration": 8,
      "level": "advanced",
      "price": 299.99,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    },
    {
      "id": "course-002",
      "title": "Beginner Cooking Basics",
      "description": "Learn fundamental cooking skills",
      "instructor": "Chef Sarah",
      "duration": 4,
      "level": "beginner",
      "price": 99.99,
      "createdAt": "2024-01-10T14:20:00Z",
      "updatedAt": "2024-01-10T14:20:00Z"
    }
  ]
}
```

---

### 2. Get Course by ID

**Endpoint:** `GET /courses/:id`

Retrieve a specific course by ID.

**URL Parameters:**
- `id` (string, required): Course ID

**Example:** `GET /courses/course-001`

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "id": "course-001",
    "title": "Advanced Pastry Making",
    "description": "Master French pastry techniques",
    "instructor": "Chef Jean Pierre",
    "duration": 8,
    "level": "advanced",
    "price": 299.99,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 3. Search Courses

**Endpoint:** `GET /courses/search`

Search courses by title.

**Query Parameters:**
- `q` (string, required): Search query

**Example:** `GET /courses/search?q=pastry`

**Response (Success):**
```json
{
  "success": true,
  "data": [
    {
      "id": "course-001",
      "title": "Advanced Pastry Making",
      "description": "Master French pastry techniques",
      "instructor": "Chef Jean Pierre",
      "duration": 8,
      "level": "advanced",
      "price": 299.99,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### 4. Get Courses by Level

**Endpoint:** `GET /courses/level/:level`

Filter courses by difficulty level.

**URL Parameters:**
- `level` (string, required): One of `beginner`, `intermediate`, `advanced`

**Example:** `GET /courses/level/beginner`

**Response (Success):**
```json
{
  "success": true,
  "data": [
    {
      "id": "course-002",
      "title": "Beginner Cooking Basics",
      "description": "Learn fundamental cooking skills",
      "instructor": "Chef Sarah",
      "duration": 4,
      "level": "beginner",
      "price": 99.99
    }
  ]
}
```

---

### 5. Get Courses by Instructor

**Endpoint:** `GET /courses/instructor/:instructor`

Get all courses taught by a specific instructor.

**URL Parameters:**
- `instructor` (string, required): Instructor name

**Example:** `GET /courses/instructor/Chef%20Jean%20Pierre`

**Response (Success):**
```json
{
  "success": true,
  "data": [
    {
      "id": "course-001",
      "title": "Advanced Pastry Making",
      "description": "Master French pastry techniques",
      "instructor": "Chef Jean Pierre",
      "duration": 8,
      "level": "advanced",
      "price": 299.99
    }
  ]
}
```

---

### 6. Create Course

**Endpoint:** `POST /courses`

Create a new course (authenticated users only).

**Headers Required:**
```
Authorization: Bearer {firebase_id_token}
```

**Request Body:**
```json
{
  "title": "Molecular Gastronomy",
  "description": "Explore scientific cooking techniques",
  "instructor": "Chef Gordon",
  "duration": 10,
  "level": "advanced",
  "price": 399.99
}
```

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "id": "course-003",
    "title": "Molecular Gastronomy",
    "description": "Explore scientific cooking techniques",
    "instructor": "Chef Gordon",
    "duration": 10,
    "level": "advanced",
    "price": 399.99
  }
}
```

---

### 7. Update Course

**Endpoint:** `PUT /courses/:id`

Update an existing course (authenticated users only).

**Headers Required:**
```
Authorization: Bearer {firebase_id_token}
```

**URL Parameters:**
- `id` (string, required): Course ID

**Request Body:**
```json
{
  "title": "Advanced Molecular Gastronomy",
  "price": 449.99
}
```

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "id": "course-003",
    "title": "Advanced Molecular Gastronomy",
    "description": "Explore scientific cooking techniques",
    "instructor": "Chef Gordon",
    "duration": 10,
    "level": "advanced",
    "price": 449.99,
    "updatedAt": "2024-01-20T15:45:00Z"
  }
}
```

---

### 8. Delete Course

**Endpoint:** `DELETE /courses/:id`

Delete a course (authenticated users only).

**Headers Required:**
```
Authorization: Bearer {firebase_id_token}
```

**URL Parameters:**
- `id` (string, required): Course ID

**Example:** `DELETE /courses/course-003`

**Response (Success):**
```json
{
  "success": true
}
```

---

## Error Handling

All endpoints return standardized error responses:

### Authentication Error (401)
```json
{
  "success": false,
  "error": "Unauthorized: Invalid token"
}
```

### Not Found Error (404)
```json
{
  "success": false,
  "error": "Course not found"
}
```

### Server Error (500)
```json
{
  "success": false,
  "error": "Failed to fetch courses: Internal server error"
}
```

---

## Rate Limiting

- **Auth endpoints:** 10 requests per minute per IP
- **Public endpoints:** 100 requests per minute per IP
- **Authenticated endpoints:** 500 requests per minute per user

---

## Examples

### Frontend Integration (JavaScript/React)

```javascript
// Get Firebase ID token
const token = await user.getIdToken();

// Fetch all courses
const response = await fetch('https://api.chefuinc.com/courses', {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  }
});

const data = await response.json();
console.log(data.data); // Array of courses

// Create new course
const newCourse = await fetch('https://api.chefuinc.com/courses', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    title: 'Sushi Mastery',
    description: 'Learn authentic sushi preparation',
    instructor: 'Chef Takeshi',
    duration: 6,
    level: 'intermediate',
    price: 199.99
  })
});

const createdCourse = await newCourse.json();
```

### cURL Examples

```bash
# Get all courses
curl -X GET https://api.chefuinc.com/courses

# Search courses
curl -X GET "https://api.chefuinc.com/courses/search?q=pastry"

# Get courses by level
curl -X GET https://api.chefuinc.com/courses/level/beginner

# Verify token
curl -X POST https://api.chefuinc.com/auth/verify-token \
  -H "Content-Type: application/json" \
  -d '{"token":"eyJhbGciOiJSUzI1NiIs..."}'

# Create course (with auth)
curl -X POST https://api.chefuinc.com/courses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_FIREBASE_TOKEN" \
  -d '{
    "title": "Sushi Mastery",
    "description": "Learn authentic sushi preparation",
    "instructor": "Chef Takeshi",
    "duration": 6,
    "level": "intermediate",
    "price": 199.99
  }'
```

---

## Support

For issues or questions, please contact the development team or open an issue in the repository.
