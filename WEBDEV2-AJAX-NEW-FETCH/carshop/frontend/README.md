# Automotive Store - React Frontend

This is the React frontend for the Automotive Store application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

The app will run on `http://localhost:3000` with proxy to Spring Boot backend at `http://localhost:8080`.

## Build for Production

Build the React app and output to Spring Boot static resources:

```bash
npm run build
```

This will compile the React app and place the built files in `../src/main/resources/static/react/`.

## Project Structure

```
frontend/
├── src/
│   ├── components/      # React components
│   │   ├── Login.jsx
│   │   ├── CarList.jsx
│   │   └── CarForm.jsx
│   ├── services/        # API services
│   │   ├── carApi.js
│   │   └── authService.js
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies
```

## Features

- **Login**: Authentication with username/password
- **Car List**: View all cars in a table
- **Add Car**: Create new car entries
- **Edit Car**: Update existing car information
- **Delete Car**: Remove cars from the system

## Integration with Spring Boot

The React app communicates with the Spring Boot backend via REST API:
- Base URL: `/api/cars`
- All API calls are proxied through Vite dev server during development
- Production build is served as static files by Spring Boot

