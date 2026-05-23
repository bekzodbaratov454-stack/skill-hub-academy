# SkillHub Academy Platform

## Project Description

SkillHub Academy is a mini Learning Management System (LMS) built using NestJS and HBS (Handlebars).

The system allows:
- Students to register and enroll in courses
- Teachers to create courses and assignments
- File uploads for assignments
- Telegram notifications
- Email verification

Frontend must be rendered using HBS inside NestJS.

---

# Technologies

## Backend
- NestJS
- TypeScript
- Sequelize ORM
- PostgreSQL
- JWT Authentication
- Nodemailer
- Multer
- Telegraf
- Jest

## Frontend
- HBS (Handlebars)
- Bootstrap 5

---

# Main Features

## Authentication
- Register
- Login
- Logout
- JWT Authentication
- Role-based authorization
- Email activation

## Student Features
- View courses
- Enroll in courses
- Upload assignments
- View grades

## Teacher Features
- Create courses
- Edit courses
- Create assignments
- Review submissions

## Admin Features
- Manage users
- Manage courses
- Manage categories

## Telegram Bot
- Assignment reminders
- Course notifications
- Student profile info

---

# Database Models

## User
```ts
id
full_name
email
password
role
is_active
telegram_id
created_at
```

## Course
```ts
id
title
description
image
teacher_id
created_at
```

## Enrollment
```ts
id
student_id
course_id
```

## Assignment
```ts
id
title
description
deadline
course_id
```

## Submission
```ts
id
assignment_id
student_id
file
score
```

---

# Folder Structure

```bash
src/
│
├── auth/
├── users/
├── courses/
├── assignments/
├── submissions/
├── telegram/
├── mail/
├── common/
│   ├── guards/
│   ├── filters/
│   ├── interceptors/
│   ├── pipes/
│   └── decorators/
│
├── config/
├── database/
├── views/
├── public/
└── main.ts
```

---

# Required Lessons Usage

## Lesson 2
- Sequelize ORM
- Associations
- CRUD operations

## Lesson 3-5
- TS Types
- Interfaces
- Enums
- Generics
- OOP
- Utility Types
- Decorators

## Lesson 6
- Controllers
- Routing
- Request handling
- Error handling

## Lesson 7
- Providers
- Dependency Injection
- Feature Modules

## Lesson 8
- Middleware
- Exception Filters

## Lesson 9
- ValidationPipe
- Custom Pipes
- Guards
- Roles Guard

## Lesson 10
- Interceptors
- Custom Decorators

## Lesson 11
- Full CRUD operations

## Lesson 12
- File upload
- Static files

## Lesson 13
- Real project architecture

## Lesson 14-16
- Unit tests
- E2E tests

## Lesson 17
- Sending emails
- Activation links

## Lesson 18-19
- Telegram bot integration

---

# Middleware Tasks

Students must implement:
- Logger middleware
- Auth middleware

---

# Guards

Students must create:
- JwtAuthGuard
- RolesGuard

---

# Custom Pipes

Students must create:
- ParseIdPipe
- FileValidationPipe

---

# Interceptors

Students must create:
- LoggingInterceptor
- ResponseTransformInterceptor

---

# Exception Filters

Students must create:
- HttpExceptionFilter
- SequelizeExceptionFilter

---

# Frontend Pages

## Public Pages
- Home
- Courses
- Login
- Register

## Student Pages
- Dashboard
- My Courses
- Assignments

## Teacher Pages
- Manage Courses
- Student Submissions

## Admin Pages
- Users Management

---

# Telegram Bot Commands

```bash
/start
/profile
/mycourses
/reminders
```

---

# Validation Requirements

- Email validation
- Password validation
- File type validation

---

# Additional Tasks

## Easy
- Pagination

## Medium
- Course search

## Hard
- Real-time notifications

---

# Time Duration

Estimated completion time:
- 3 days

---

# Expected Outcome

Students will learn:
- Real NestJS architecture
- Authentication
- Authorization
- Sequelize ORM
- File uploads
- Telegram bots
- Testing
- HBS rendering