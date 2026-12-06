# E-Commerce Backend

## Project Description
This project is an E-Commerce Backend application developed using Node.js, Express.js, and MongoDB. It provides REST APIs for user authentication, product management, order management, and product recommendations.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token (JWT)
- express-validator
- Altair AI Studio (RapidMiner)

## Features

### 1. User Authentication
- User Registration
- User Login
- Password Hashing using bcryptjs
- JWT-based Authentication

### 2. Product Management
- Create Products
- View Products
- Update Products
- Delete Products
- Search, Filter, and Sort Products

### 3. Order Management
- Create Orders
- View Orders
- Update Orders
- Delete Orders

### 4. Role-Based Access Control
- Authentication Middleware
- Role-Based Authorization

### 5. Security Practices
- Password Hashing
- JWT Authentication
- Input Validation and Sanitization
- Error Handling

### 6. Product Recommendation System
Altair AI Studio (RapidMiner) is used to implement a rule-based product recommendation workflow.

The workflow analyzes user behavior and product attributes, joins product data based on category, and filters products to generate recommendations.

The recommendation results are exported to a CSV file and integrated into the backend through a REST API.


## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/Neethu-Krrishnan/Backend-ecommerse.git
```

2. Navigate to the project folder:

```bash
cd Backend-ecommerse
```

3. Install dependencies:

```bash
npm install
```

4. Configure the MongoDB connection in `config/db.js`.

5. Start the server:

```bash
node server.js
```

## API Base URL

```text
http://localhost:3000/api/v1/
```

## Main API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /user/register | Register a user |
| POST | /user/login | Login |
| GET | /user/profile | Get user profile |
| PUT | /user/profile | Update user profile |
| GET | /product | Get products |
| POST | /product | Create a product |
| PUT | /product/:id | Update a product |
| DELETE | /product/:id | Delete a product |
| POST | /order | Create an order |
| GET | /order | Get orders |
| GET | /recommendations | Get recommended products |

## Version Control

Git is used for version control, and the project is hosted on GitHub.

**GitHub Repository:**  
https://github.com/Neethu-Krrishnan/Backend-ecommerse

## Conclusion

This project demonstrates modular backend development, REST API implementation, authentication, authorization, security practices, database integration, and a rule-based product recommendation system using Altair AI Studio.