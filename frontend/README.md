# Energy Management System - Frontend

React SPA for Energy Management System with JWT authentication.

## Features

- **Authentication**: Login/Register with JWT token storage
- **Admin Dashboard**: CRUD operations for Users and Devices, Device assignment
- **Client Dashboard**: View assigned devices
- **Role-based Access**: ADMIN and CLIENT roles with protected routes

## Prerequisites

- Node.js (v14+)
- npm or yarn
- Backend services running (via Docker Compose)

## Installation

```bash
npm install
```

## Running the Application

```bash
npm start
```

The application will open at `http://localhost:3000`

## Project Structure

```
src/
├── api/
│   └── AuthApi.js          # Axios instance with JWT interceptor
├── components/
│   ├── AdminDashboard.js   # Admin dashboard container
│   ├── ClientDashboard.js  # Client dashboard
│   ├── DeviceCRUD.js       # Device management
│   ├── LoginRegisterPage.js # Auth page
│   ├── UserCRUD.js         # User management
│   ├── Dashboard.css
│   └── LoginRegisterPage.css
├── context/
│   └── AuthContext.js      # Authentication state management
├── App.js                  # Main app with routing
├── App.css
├── index.js
└── index.css
```

## API Endpoints

All requests go through Traefik at `http://localhost`:

### Auth (Public)
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT

### Users (ADMIN only)
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Devices (ADMIN for CRUD, CLIENT for my-devices)
- `GET /api/devices` - Get all devices (ADMIN)
- `POST /api/devices` - Create device (ADMIN)
- `PUT /api/devices/{id}` - Update device (ADMIN)
- `DELETE /api/devices/{id}` - Delete device (ADMIN)
- `POST /api/devices/{deviceId}/assign/{userId}` - Assign device (ADMIN)
- `GET /api/devices/my-devices` - Get my devices (CLIENT)

## Default Credentials

After registration, you can create users with different roles:

**Admin User:**
- Username: admin
- Password: admin123
- Role: ADMIN (set via API or database)

**Client User:**
- Username: client1
- Password: client123
- Role: CLIENT (default)

## Authentication Flow

1. User enters credentials on Login/Register page
2. JWT token received from `/api/auth/login`
3. Token stored in localStorage
4. Token automatically included in all API requests via Axios interceptor
5. User redirected to appropriate dashboard based on role

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Troubleshooting

**CORS Issues:**
Ensure backend services have CORS enabled or use a proxy.

**401 Unauthorized:**
Check that JWT token is valid and not expired.

**Cannot connect to backend:**
Ensure Docker Compose services are running:
```bash
docker-compose ps
```

**Role not recognized:**
Ensure the role in JWT matches "ADMIN" or "CLIENT" exactly.