
# Firebase React Auth Template

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react&logoColor=white)](https://reactjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%26%20Firestore-FFCA28?logo=firebase&logoColor=white)](https://firebase.google.com/)
[![Vite](https://img.shields.io/badge/Vite-Ready-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![CRA](https://img.shields.io/badge/Create_React_App-Supported-61DAFB?logo=react&logoColor=white)](https://create-react-app.dev/)

A production-ready React authentication template with Firebase Authentication and Firestore integration. Includes Email/Password + Google Sign-In, Protected Routes, and Password Reset.

## ✨ Features

- 🔐 Email/Password Authentication
- 🟢 Google Sign-In (Popup & Redirect)
- 🔑 Protected Routes with React Router v6
- 🔄 Password Reset & Email Verification Flow
- 📦 Firestore Integration Ready (users collection auto-created)
- 🌐 React Router v6 + Context API
- 🎨 Clean, Responsive UI (Tailwind CSS optional)
- 🧪 TypeScript Support (optional – just rename `.js` to `.tsx`)

## 🚀 Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/dave-ai/Fire-Auth-Kit.git
cd fire-auth-kit 
```

### 2. Install dependencies

```bash
# Using npm
npm install

# Using yarn
yarn install

# Using pnpm
pnpm install
```

### 3. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name (e.g., `my-auth-app`)
4. Disable Google Analytics (optional)
5. Click "Create project"

### 4. Register Your Web App

1. In your project dashboard, click the `</>` (Web) icon
2. Enter app nickname (e.g., `auth-web`)
3. Check "Also set up Firebase Hosting" (optional)
4. Click "Register app"
5. **Copy the Firebase config object** – you’ll need it next

### 5. Configure Environment Variables

#### For Create React App (CRA):

Create `.env` in project root:

```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=1234567890
REACT_APP_FIREBASE_APP_ID=1:1234567890:web:abc123defghijk
```

#### For Vite:

Create `.env` in project root:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
VITE_FIREBASE_APP_ID=1:1234567890:web:abc1234567890abcdef
```

### 6. Enable Authentication Providers

1. In Firebase Console → Authentication → Sign-in method
2. Enable **Email/Password**
3. Click "Add new provider" → **Google**
4. Set Project support email → Save

### 7. (Optional) Set Up Firestore Database

1. Go to Firestore Database → "Create database"
2. Start in **test mode** (for development)
3. Choose location → Enable

> ⚠️ **Security Warning**: Test mode allows public access. Always set proper rules before production!

### 8. Start the Development Server

```bash
# For Vite
npm run dev
# or
yarn dev

# For Create React App
npm start
# or
yarn start
```

App will run at:
- CRA: http://localhost:3000
- Vite: http://localhost:5173

## 📁 Project Structure

```
src/
├── context/            # AuthContext & AuthProvider
├── firebase/           # firebase.js config & init
├── components/         # Reusable UI components
├── pages/              # Login, Signup, Dashboard, etc.
├── routes/             # ProtectedRoute component
├── App.jsx             # Main app with routing
└── main.jsx            # Entry point (Vite) / index.js (CRA)
```

## 🔧 Available Scripts

```bash
# Development
npm run dev      # Vite
npm start         # CRA

# Build for production
npm run build

# Preview production build (Vite only)
npm run preview

# Run tests (if configured)
npm test
```

## 🌐 Environment Variables Reference

| Variable                                   | Description                  | Required |
|--------------------------------------------|------------------------------|----------|
| `VITE_FIREBASE_API_KEY` / `REACT_APP_FIREBASE_API_KEY` | Firebase API Key             | Yes      |
| `VITE_FIREBASE_AUTH_DOMAIN` / `REACT_APP_FIREBASE_AUTH_DOMAIN` | Auth Domain                  | Yes      |
| `VITE_FIREBASE_PROJECT_ID` / `REACT_APP_FIREBASE_PROJECT_ID`   | Project ID                   | Yes      |
| `VITE_FIREBASE_STORAGE_BUCKET` / `REACT_APP_FIREBASE_STORAGE_BUCKET` | Storage Bucket               | Yes      |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` / `REACT_APP_FIREBASE_MESSAGING_SENDER_ID` | Messaging Sender ID          | Yes      |
| `VITE_FIREBASE_APP_ID` / `REACT_APP_FIREBASE_APP_ID` | App ID                       | Yes      |
---
## Preview
Login            | Sign Up                  | Forgot Password      |
|--------------|---------------|---------------|
![see](public/Login.png)|![see](public/sign-in.png)|![see](public/resetpassword.png)
---

## 🛡️ Recommended Firestore Security Rules (Production)

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

Or more granular per-collection rules as your app grows.

---

**Ready to extend with user profiles, roles, email verification, and more!**

Happy coding! 🚀

Made with 💖 [[Nexora](https://github.com/davex-ai)
