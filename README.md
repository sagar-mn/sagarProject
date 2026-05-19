# NexusCart - Modern E-Commerce Platform

This is a production-quality full-stack E-Commerce Platform built with Java Spring Boot and React.

## 🚀 Tech Stack

**Frontend:**
- React (Vite)
- Tailwind CSS
- React Router DOM
- Redux Toolkit
- Framer Motion
- Axios

**Backend:**
- Java Spring Boot 3
- Spring Security & JWT Authentication
- Spring Data JPA
- MySQL
- Redis (Caching)
- Docker Compose

## 📦 Features

- **Authentication:** JWT-based user login and registration.
- **Product Catalog:** Browse products, categories, with beautiful UI cards.
- **Recommendation Engine:** Mock AI endpoints for "Recommended for you" and "Similar products".
- **Responsive UI:** Built with Tailwind CSS and animated using Framer Motion.

## 🛠️ Setup Instructions

### 1. Database Setup (Docker)

If you have Docker installed, you can spin up the MySQL and Redis instances easily:

```bash
docker-compose up -d
```

*Note: If you do not have Docker, please install MySQL locally and create a database named `ecommerce_db` with `root`/`root` credentials, or modify the `application.yml` accordingly.*

### 2. Backend Setup

Ensure you have Java 17 and Maven installed.

```bash
cd backend
mvn clean install
mvn spring-boot:run
```
The backend server will start on `http://localhost:8080`.

### 3. Frontend Setup

Ensure you have Node.js installed.

```bash
cd frontend
npm install
npm run dev
```
The React frontend will start on `http://localhost:5173`.

## 📂 Project Structure

- `backend/`: Spring Boot REST API
- `frontend/`: React Vite application
- `docker-compose.yml`: Infrastructure containers

## 🔐 API Endpoints
- `POST /api/auth/signin` - Login
- `POST /api/auth/signup` - Register
- `GET /api/products` - List products
- `GET /api/categories` - List categories
- `GET /api/recommendations/user/{id}` - AI Recommendations

Designed with ❤️ for premium e-commerce experiences.
