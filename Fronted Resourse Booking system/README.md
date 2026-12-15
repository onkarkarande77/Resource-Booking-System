# ResourceHub — React frontend

A responsive React + Vite frontend built to work with the uploaded Resource Booking System Spring Boot API.

## Features
- JWT login and logout; role-aware ADMIN / USER interface
- Overview dashboard with resource and reservation summaries
- Resource catalogue and search; ADMIN resource create, update and delete
- Create, update and delete reservations
- Reservation filtering by status and price, with pagination
- ADMIN member listing
- Responsive desktop and mobile layout, form validation and API error messages

## Requirements
- Node.js 18+ and npm
- Your Spring Boot backend running on `http://localhost:8080`
- MySQL configured and the backend started successfully

## Run
1. Extract this frontend folder.
2. Open a terminal in the folder.
3. Install packages: `npm install`
4. Start the React app: `npm run dev`
5. Open the URL shown by Vite (normally `http://localhost:5173`).

The Vite development server proxies `/api/*` to `http://localhost:8080/*`, so no Spring CORS change is required during local development.

## Demo accounts from backend DataInitializer
- ADMIN: `admin` / `admin123`
- USER: `user` / `user123`

Change these seeded credentials before using the application outside local development.

## API mapping
| Frontend action | Backend endpoint |
|---|---|
| Login | `POST /auth/login` |
| List resources | `GET /resources?page=0&size=50` |
| Create resource (ADMIN) | `POST /resources` |
| Update resource (ADMIN) | `PUT /resources/{id}` |
| Delete resource (ADMIN) | `DELETE /resources/{id}` |
| List reservations | `GET /reservations?page=0&size=10&sort=createdAt,desc` |
| Filter reservations | `GET /reservations?status=...&minPrice=...&maxPrice=...` |
| Create reservation | `POST /reservations` |
| Update reservation | `PUT /reservations/{id}` |
| Delete reservation | `DELETE /reservations/{id}` |
| List users (ADMIN) | `GET /users` |

Reservation payload intentionally does **not** send `userId`; backend resolves reservation ownership from the authenticated JWT principal. The frontend only sends `status` for ADMIN reservation updates/creation.

## Configure API URL
Default local setup uses `/api` and Vite proxy. For a separately hosted API, create `.env` based on `.env.example` and set:
`VITE_API_BASE_URL=https://your-api-host`
Then configure CORS on the Spring Boot backend to allow your frontend origin.

## Notes
- Resource list is loaded with 50 items per page; reservation list uses the backend's page response.
- Dashboard stats are based on the resources currently loaded and the current reservation page.
- Backend remains the source of truth for permissions, ownership, validation and booking-overlap checks.
