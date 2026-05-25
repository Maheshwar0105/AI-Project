# AI-Based Face Recognition Attendance & Secure Login System

A modern, full-stack application built with React.js, Node.js, and MongoDB that uses `face-api.js` for facial biometric authentication and automated attendance marking.

## Features
- **Biometric Authentication**: Secure login using facial recognition.
- **Automated Attendance**: Marking attendance instantly upon successful face login.
- **Manual Authentication**: Traditional email/password login and registration.
- **Admin Dashboard**: Comprehensive view of all attendance records with filtering and CSV export.
- **User Dashboard**: Personal attendance history and statistics.
- **Real-time Detection**: Live webcam feedback with face bounding box detection.
- **Modern UI**: Dark-themed, responsive design with glassmorphism aesthetics.

## Tech Stack
- **Frontend**: React.js, Vite, Framer Motion, Lucide React, Axios.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose).
- **AI**: `face-api.js` (TensorFlow.js based).
- **Auth**: JWT (JSON Web Tokens), Bcrypt.js for password hashing.

## Prerequisites
- Node.js (v16+)
- MongoDB (Local or Atlas)
- Webcam (for facial recognition)

## Installation & Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd AI-Project
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` folder:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```
Start the backend:
```bash
npm run dev # or node server.js
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```
**CRITICAL: Download Face-API Models**
The system requires the pre-trained weights for `face-api.js`.
1. Create a `public/models` folder in the frontend.
2. Download the models from [face-api.js weights repository](https://github.com/justadudewhohacks/face-api.js/tree/master/weights).
3. You specifically need:
   - `tiny_face_detector_model-weights_manifest.json`
   - `tiny_face_detector_model-shard1`
   - `face_landmark_68_model-weights_manifest.json`
   - `face_landmark_68_model-shard1`
   - `face_recognition_model-weights_manifest.json`
   - `face_recognition_model-shard1`

Start the frontend:
```bash
npm run dev
```

## Project Structure
```text
├── backend/
│   ├── config/         # Database connection
│   ├── controllers/    # Route logic (Auth, Attendance)
│   ├── middleware/     # Auth & Admin protectors
│   ├── models/         # MongoDB Schemas
│   ├── routes/         # API Endpoints
│   └── server.js       # Entry point
└── frontend/
    ├── public/models/  # AI Weights
    ├── src/
    │   ├── components/ # Reusable UI pieces
    │   ├── context/    # Global State (Auth)
    │   ├── pages/      # Application Pages
    │   ├── utils/      # API & FaceAPI helpers
    │   └── App.jsx     # Routing
```

## License
MIT
