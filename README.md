# SMTP Email Service

Production-ready email service built with NestJS, TypeScript, MongoDB, and Nodemailer.

## Features

- Send emails via SMTP
- Log all email attempts (sent/failed) in MongoDB
- REST API with validation
- Swagger documentation
- Type-safe with TypeScript

## Setup

1. **Install dependencies**
```bash
npm install
```

2. **Configure environment**
Copy `.env.example` to `.env` and update with your SMTP credentials:
```bash
cp .env.example .env
```

3. **Start MongoDB**
```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Or use local MongoDB installation
```

4. **Run the application**
```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

## API Endpoints

### Send Email
```
POST /email/send
```
**Body:**
```json
{
  "to": "recipient@example.com",
  "cc": "cc@example.com",
  "bcc": "bcc@example.com",
  "subject": "Test Email",
  "body": "Hello, this is a test email.",
  "isHtml": false
}
```

### Get All Email Logs
```
GET /email/logs
```

### Get Email by ID
```
GET /email/logs/:id
```

## Swagger Documentation

Access API documentation at: `http://localhost:3000/api`

## SMTP Configuration

For Gmail:
1. Enable 2-factor authentication
2. Generate an app password: https://myaccount.google.com/apppasswords
3. Use the app password in `.env` file

## Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** NestJS
- **Database:** MongoDB
- **Email:** Nodemailer
- **Validation:** class-validator
- **Documentation:** Swagger

