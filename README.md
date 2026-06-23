# DishHub - Real-Time Dish Management Dashboard

A full-stack, real-time web application to manage and display dish publishing status. The interface updates instantly on all connected dashboards when changes are made via the client app UI or directly from the backend.

---

## 🚀 Tech Stack

### Frontend (Client)
- **Framework**: React.js (via Vite)
- **Styling**: Vanilla CSS (Premium, dark-themed, glassmorphic layout)
- **Sockets**: Socket.io-client for real-time listener binding
- **Icons**: Lucide React

### Backend (Server)
- **Runtime**: Node.js & Express.js
- **Database**: MongoDB (Atlas cloud database)
- **Sockets**: Socket.io for managing WebSocket event broadcasts

---

## 🛠️ Project Structure
```
DishHub/
├── package.json               # Root monorepo workspace configuration
├── README.md                  # Setup and execution guide
├── scripts/
│   └── toggle-dish.js         # Command line tool to simulate direct backend updates
├── server/                    # Backend API and MongoDB connection
│   ├── database.js            # MongoDB Schema, connection, seed data, and query wrappers
│   ├── server.js              # Express REST router and Socket.io controller
│   └── package.json
└── client/                    # React frontend application
    ├── src/
    │   ├── App.jsx            # Core dashboard layout and socket controllers
    │   ├── index.css          # Dark-theme glassmorphism styling definitions
    │   ├── main.jsx
    │   └── components/
    │       ├── DishCard.jsx   # Individual dish component with iOS-style toggle
    │       └── Toast.jsx      # Slide-in notifications for backend alerts
    ├── index.html
    └── package.json
```

---

## 🚀 Installation & Execution

### 1. Prerequisite
Ensure [Node.js](https://nodejs.org/) (v16+) is installed on your computer.

### 2. Dependency Installation
In the root directory, install all required packages for both the client and server:
```bash
npm run install:all
```

### 3. Running the Developer Environment
To start the backend server (on port `5001`) and the Vite React frontend (on port `5173`) concurrently, run:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📢 Real-Time Updates Simulation

To verify that the dashboard reacts instantly to status changes triggered **directly on the backend** (the bonus requirement):

1. Keep the dashboard open in your browser.
2. Open a separate terminal window and run:
   ```bash
   npm run toggle-dish <dishId>
   ```
   *Example:*
   ```bash
   npm run toggle-dish 1
   ```
3. Watch the browser dashboard:
   - The status switch for "Lashkari Tomato Bhajiya" will slide to its new state.
   - The statistics counters (Published vs Unpublished) will recalculate.
   - A glowing **"System Direct Update"** notification toast will slide in from the bottom right to notify the client of the direct backend database update.
