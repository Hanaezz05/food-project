
# LOQMA – Food Ordering Website

## Project Overview

LOQMA is a full-stack food ordering website developed as part of our Web Development course.

The website allows customers to browse food items, explore different categories, search and sort dishes, view food details, submit reviews, add items to their shopping cart, and complete a demo checkout.

Phase 2 extends the original Phase 1 frontend by integrating a RESTful API and a MongoDB database while preserving the original Figma design, responsive layout, and light and dark themes.

## Team Members

| Member | Full Name | Student ID | Main Contribution |
|---|---|---|---|
| 1 | Hana Mohamed Ezzeldin | 2403242224 | Repository setup, Express server, database models, and Reviews API |
| 2 | Youssef Sherif | 2403244508 | Food items GET endpoints, filtering, and dynamic food details page |
| 3 | Heba Mohamed Mesbah | 2403241411 | Food items POST, PUT, and DELETE endpoints, validation, review form, and cart ID integration |
| 4 | Nour Mohamed Samy | 2403241277 | Admin management page and shopping cart API integration |
| 5 | Nour Osama Gaber | 2403249351 | Database seed data, seed script, dynamic menu, filtering, and sorting |
| 6 | Nour Mahmoud Abdelmoneim | 2403244754 | Shared API helpers, dynamic landing testimonials, carousel integration, documentation, screenshots, and integration testing |

## Main Features

- Responsive food ordering website.
- Light and dark themes.
- Dynamic menu connected to MongoDB.
- Food categories: Burgers, Pizza, Desserts, and Drinks.
- Search, category filtering, and price sorting.
- Individual food details pages.
- Customer ratings and reviews.
- Dynamic landing page testimonials.
- Shopping cart with quantity controls.
- Demo registration and login.
- Demo checkout and order confirmation.
- Admin food management (add, edit, and delete).
- Persistent food and review data in MongoDB.
- API validation and error handling.

## Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- Local Storage
- Figma

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- cors
- nodemon

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Postman

## Project Structure

```text
food-project/
├── backend/
│   ├── models/
│   │   ├── FoodItem.js
│   │   └── Review.js
│   ├── server.js
│   ├── data.js
│   ├── seed.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
├── frontend/
│   ├── index.html
│   ├── pages/
│   ├── css/
│   ├── js/
│   │   ├── api.js
│   │   ├── landing.js
│   │   ├── listing.js
│   │   ├── details.js
│   │   ├── reviews.js
│   │   ├── cart.js
│   │   └── cart-page.js
│   └── assets/
├── docs/
│   └── screenshots/
├── .gitignore
└── README.md
```

## Database Design

The application uses MongoDB with two main collections.

### Food Items

Stores information about the available dishes, including:

- Unique MongoDB ID
- Food name
- Description
- Category
- Price
- Image
- Rating
- Availability

### Reviews

Stores customer feedback, including:

- Customer name
- Email
- Rating
- Comment
- Associated food item (optional)
- Avatar
- Creation and update timestamps

The seed script initializes the database with:

- 36 food items
- 8 landing page testimonials
- 3 food item reviews

## Installation and Setup

### Prerequisites

Make sure the following software is installed:

- Node.js (LTS version recommended)
- npm
- MongoDB Community Server
- Git

Make sure MongoDB is running before starting the backend.

### 1. Clone the Repository

```bash
git clone https://github.com/Hanaezz05/food-project.git
cd food-project
```

### 2. Navigate to the Backend

```bash
cd backend
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend directory using `.env.example` as a template.

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/food_ordering
```

The `.env` file should remain local and must not be committed to GitHub.

### 4. Install Dependencies

```bash
npm install
```

### 5. Seed the Database

```bash
npm run seed
```

This command populates the database with the initial food items and customer reviews.

**Note:** Running the seed command again resets the seeded collections and may remove previously added items and reviews.

### 6. Start the Server

```bash
npm run dev
```

### 7. Open the Website

Open the following URL in your browser:

http://localhost:3000

The Express server serves both the frontend and the backend API. A separate Live Server is not required.

## API Documentation

Base URL:

```text
http://localhost:3000/api
```

### Food Items API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/items` | Retrieve all food items |
| GET | `/api/items?category=Pizza` | Filter items by category |
| GET | `/api/items?search=burger` | Search for food items |
| GET | `/api/items?sort=price_asc` | Sort items by price |
| GET | `/api/items?available=true` | Filter available food items |
| GET | `/api/items/:id` | Retrieve a specific food item |
| POST | `/api/items` | Create a new food item |
| PUT | `/api/items/:id` | Update an existing food item |
| DELETE | `/api/items/:id` | Delete a food item |

### Supported Sorting Options

- `price_asc`: Price from low to high.
- `price_desc`: Price from high to low.
- `rating_desc`: Highest-rated items first.

### Reviews API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/reviews` | Retrieve customer reviews |
| GET | `/api/reviews?limit=8` | Retrieve the latest eight reviews |
| GET | `/api/reviews?foodItem=:id` | Retrieve reviews for a specific food item |
| POST | `/api/reviews` | Submit a new customer review |

### HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Successful request |
| 201 | Resource successfully created |
| 400 | Invalid request or validation error |
| 404 | Requested resource not found |
| 500 | Internal server error |

## Frontend and Backend Integration

The frontend communicates with the backend through the shared `frontend/js/api.js` file.

This file provides reusable asynchronous functions for retrieving, creating, updating, and deleting food items and submitting customer reviews.

The landing page dynamically retrieves the latest eight reviews from the database while preserving the original testimonial carousel, navigation arrows, pagination dots, and visual design.

The menu and food details pages retrieve food information from the REST API instead of relying on static food data.

## Authentication and Checkout

Registration, login, and shopping cart storage use browser Local Storage for demonstration purposes.

Food items and customer reviews are stored persistently in MongoDB.

Checkout is a demonstration feature. No real payments are collected, and no real orders are submitted.

The demo authentication system is intended for educational purposes and is not production-ready authentication.

## Testing

The integration testing process covers:

- Server and database connection.
- API requests and responses.
- Invalid input and error handling.
- Dynamic landing testimonials.
- Carousel navigation.
- Menu filtering, searching, and sorting.
- Food details and review submission.
- Shopping cart and quantity controls.
- Login and demo checkout.
- Admin CRUD operations.
- Database persistence after server restart.
- Light and dark themes.
- Responsive layouts.
- Browser console errors.
- Clean installation from GitHub.

## Screenshots

### Home Page – Light Mode

![Home Light Mode](docs/screenshots/home-light.png)

### Home Page – Dark Mode

![Home Dark Mode](docs/screenshots/home-dark.png)

### Menu Page – Light Mode

![Menu Light Mode](docs/screenshots/menu-light.png)

### Menu Page – Dark Mode

![Menu Dark Mode](docs/screenshots/menu-dark.png)

### Food Details – Light Mode

![Details Light Mode](docs/screenshots/details-light.png)

### Food Details – Dark Mode

![Details Dark Mode](docs/screenshots/details-dark.png)

### Shopping Cart – Light Mode

![Cart Light Mode](docs/screenshots/cart-light.png)

### Shopping Cart – Dark Mode

![Cart Dark Mode](docs/screenshots/cart-dark.png)

### Admin Page – Light Mode

![Admin Light Mode](docs/screenshots/admin-light.png)

### Admin Page – Dark Mode

![Admin Dark Mode](docs/screenshots/admin-dark.png)

## Version Control

Git and GitHub are used for collaboration and version control.

Each team member is responsible for their assigned implementation and contributes through branches and pull requests.

The repository excludes local environment files and installed dependencies.

## Conclusion

LOQMA demonstrates the integration of a responsive frontend with a RESTful backend and a persistent MongoDB database.

The project applies full-stack web development concepts, including API communication, database operations, input validation, dynamic content rendering, responsive design, and collaborative software development.

---

Developed by the LOQMA Team | 2026

## Admin Page Screenshots

### Light
![Admin light](docs/screenshots/admin-light.png)

### Dark
![Admin dark](docs/screenshots/admin-dark.png)
