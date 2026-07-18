# MoovyGo

MoovyGo is a full-stack movie ticket booking application built with the MERN stack. It allows users to explore the latest and upcoming movies, select seats through an interactive booking interface, and download booking tickets after confirmation. The project demonstrates modern full-stack development, secure authentication, responsive UI design, and role-based access for users and administrators.

## Features

### Movie Discovery

* Browse currently running and upcoming movies
* Search and filter movies
* View detailed movie information including title, genres, cast, and banners

### Ticket Booking

* Interactive seat selection interface
* Real-time visualization of available and booked seats
* Multiple seat booking
* Ticket confirmation with sound effects
* Download booking ticket after confirmation

### My Bookings

* Dedicated **My Bookings** page for authenticated users.
* View all previously booked tickets.
* Displays movie details, show timing, selected seats, screen number, and booking information.
* Bookings are linked with both the authenticated user and the corresponding movie using MongoDB references.

### Secure Authentication

* User registration and login
* JWT-based authentication
* HTTP-only cookie authentication for secure sessions

### Admin Dashboard

* Separate admin login for administrators
* Upload new movies
* Delete movies that are no longer available
* View all customer bookings
* Search and filter booking records

### Responsive UI

* Clean and responsive design
* Smooth animations and transitions
* Well-organized project architecture

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Tailwind CSS
* Axios
* Context API

### Backend

* Node.js
* Express.js
* Mongoose
* JWT Authentication

### Database

* MongoDB 

---

## Deployment

| Service  | Platform      |
| -------- | ------------- |
| Frontend | Vercel        |
| Backend  | Render        |
| Database | MongoDB Atlas |

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/Nazrulali10/MoovyGo.git
cd MoovyGo
```

### Install Dependencies

#### Client

```bash
cd client
npm install
npm run dev
```

#### Server

```bash
cd server
npm install
npm start
```

---

## Environment Variables

### Client (`client/.env`)

```env
VITE_CURRENCY=₹
VITE_BACKEND_URL=your_backend_url
```

### Server (`server/.env`)

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret_key

JWT_SECRET_KEY=your_jwt_secret

NODE_ENV=development

OWNER_EMAIL=your_owner_email
OWNER_PASSWORD=your_owner_password
```

---

## Project Structure

```txt

Client/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── animation/
│   │   ├── sounds/
│   │   └── ui/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── .env

Server/
├── configs/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── .env
└── index.js
```

---

## Future Improvements

* QR code-based movie tickets
* User profile management

---

## Author

**Nazrul Ali**

Built as a portfolio project to demonstrate full-stack web development using the MERN stack, secure JWT authentication, role-based access control, responsive UI design, interactive seat booking, Context API state management, and scalable application architecture.



