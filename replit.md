# Admin Dashboard Project

## Overview
A full-stack admin dashboard application with React frontend and Express.js backend using SQLite database. The project enables CRUD operations for managing categories through a clean Material UI interface.

## Architecture
- **Frontend**: React with Material UI, served via Python HTTP server on port 5000
- **Backend**: Express.js REST API with SQLite database on port 3001
- **Database**: In-memory SQLite database with categories table

## Recent Changes (September 22, 2025)
- Successfully imported and configured GitHub project for Replit environment
- Fixed React Scripts dependency conflicts by creating simplified HTML/JS approach
- Configured both frontend and backend to work properly in Replit
- Set up deployment configuration for VM deployment
- All workflows running successfully

## User Preferences
- Clean, simple interface preferred
- Working solution over complex setup

## Project Structure
```
backend/
  ├── server.js           # Express server entry point
  ├── package.json        # Backend dependencies
  ├── models/
  │   └── category.js     # SQLite database setup
  └── routes/
      └── categories.js   # Category CRUD API routes

frontend/
  ├── simple.html         # React app with Material UI
  ├── server.py          # Python HTTP server
  ├── package.json       # Frontend dependencies (React Scripts)
  └── src/               # Original React components (alternative approach)
      ├── App.js
      ├── api/api.js
      └── components/
```

## Setup and Configuration
- Frontend serves on port 5000 (0.0.0.0 binding for Replit)
- Backend API on port 3001
- Deployment configured for VM target with both services
- Workflows configured for both frontend and backend
- API calls properly routed between services

## Current Status
✅ Fully functional and ready to use
✅ Both development workflows running
✅ Deployment configuration complete
✅ All components tested and verified working