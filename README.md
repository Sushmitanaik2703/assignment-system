
# assignment-system
# Assignment Workflow & Submission Tracking System

## 🚀 Overview
This project is a backend API system to manage assignments, submissions, and workflow lifecycle.

## 🛠 Tech Stack
- Node.js
- Express.js
- MongoDB (Mongoose)

## ⚙️ Setup Instructions
1. Clone repo
2. Run: npm install
3. Add MongoDB connection in config/db.js
4. Run: npm start

## 📌 API Endpoints

### Assignments
POST /api/assignments → Create assignment  
GET /api/assignments → Get all assignments  
GET /api/assignments/:id → Get one assignment  
PUT /api/assignments/:id → Update  
DELETE /api/assignments/:id → Delete  

### Submissions
POST /api/submissions → Submit assignment  
GET /api/assignments/:id/submissions → Get submissions  

## ✅ Features
- Assignment lifecycle (active → closed)
- Deadline validation
- Submission tracking
- Request logging middleware

## 🎯 Bonus Features
- Filter assignments by status
- Pagination
- Prevent late submissions
