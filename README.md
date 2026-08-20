# 📱 Sastagram — Full-Stack Social Media Platform

> **CodeAlpha Full-Stack Development Internship — Task 2**  
> A modern, responsive, full-stack social media application built from scratch using React, Node.js, Express.js, and MongoDB Atlas, deployed seamlessly on Vercel.

---

## 🔗 Live Links & Deployment

- 🌐 **Live Web Application:** [https://sastagram-codealpha.vercel.app/](https://sastagram-codealpha.vercel.app/)
- ⚙️ **Live Backend API (Health Check):** [https://sastagram-backend.vercel.app/api/health](https://sastagram-backend.vercel.app/api/health)
- 💻 **GitHub Repository:** [https://github.com/abdullahkhanathitms/social-media-app-codealpha-task2](https://github.com/abdullahkhanathitms/social-media-app-codealpha-task2)

---

## ✨ Key Features

- 🔐 **User Authentication & Profiles:** Secure registration, login with `bcrypt` password hashing, JWT token authentication, and customized profile pages.
- 📸 **Post Creation & Interactive Feed:** Upload image posts with captions, view a dynamic home feed, and open interactive post detail modals.
- ❤️ **Social Engagements:** Instant like/unlike toggle with counters, multi-user commenting system, and thread management.
- 👥 **Follow & Unfollow System:** Real-time user relationship tracking with live follower/following counter updates.
- 🔍 **User Search & Discovery:** Real-time user search bar to instantly find and explore other developer profiles.
- 🔔 **Activity Notifications:** Alert feed notifying users of post likes, comments, and new followers.
- 📱 **Responsive Mobile-First UI:** Tailored layout with Desktop Sidebar, Mobile Topbar, and Bottom Navigation bar.
- 🛡️ **Resilient Architecture:** Cloud database integration with MongoDB Atlas + Mongoose ODM with graceful in-memory fallback storage mode for zero downtime.

---

## 🛠️ Tech Stack & Architecture

### **Frontend**
- **Framework:** React 18, Vite
- **State Management:** React Context API (`AuthContext`, `ThemeContext`)
- **UI & Styling:** Responsive CSS3 (Glassmorphism & Flexbox/Grid), Lucide React Icons

### **Backend**
- **Runtime:** Node.js
- **Framework:** Express.js RESTful API
- **Database:** MongoDB Atlas (Cloud) via Mongoose ODM
- **Authentication:** JSON Web Tokens (JWT) & `bcryptjs`

### **Deployment & DevOps**
- **Hosting:** Vercel (Frontend SPA & Vercel Serverless Functions for Backend)
- **Version Control:** Git & GitHub (Continuous Deployment)

---

## 📂 Project Structure

```text
project-root/
├── api/
│   └── index.js              # Serverless entry point for Vercel
├── backend/
│   ├── config/               # DB connection & seed data
│   ├── controllers/          # Express route controllers (Auth, Posts, Users, etc.)
│   ├── models/               # Mongoose schemas (User, Post, Comment, Follow, Notification)
│   ├── routes/               # API route definitions
│   ├── services/             # Storage service layer & fallback memory engine
│   ├── app.js                # Express app initialization
│   ├── server.js             # Local server listener
│   └── vercel.json           # Backend Vercel serverless configuration
├── frontend/
│   ├── src/
│   │   ├── components/       # React UI components (Feed, Profile, Search, Modals)
│   │   ├── context/          # Auth & Theme context providers
│   │   ├── services/         # API fetch client
│   │   └── App.jsx           # Main App component
│   ├── index.html
│   ├── vite.config.js
│   └── vercel.json           # Frontend Vercel SPA routing configuration
└── README.md
```

---

## 🚀 Local Development Setup

### 1. Prerequisites
- Node.js (v18+)
- npm or yarn
- MongoDB Atlas cluster or local MongoDB connection

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```
Create a `.env` file inside `backend/` with:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.qovyzv4.mongodb.net/sastagram?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 License & Acknowledgments

This project was built for the **CodeAlpha Full-Stack Web Development Internship (Task 2)**. Special thanks to the **CodeAlpha** team for mentorship and guidance!

---
*Developed by Abdullah Khan* 🚀
