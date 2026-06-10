# Library Management System - Backend (Question 2)

Node.js + Express + MongoDB backend with JWT authentication and role-based access control.

## Tech Stack

- Node.js & Express.js
- MongoDB with Mongoose
- JWT Authentication
- MVC Project Structure

## Setup

```bash
cd Question2
npm install
npm run seed
npm start
```

Server runs on **port 5000**.

## Seeded Accounts

| Role      | Email                  | Password    |
|-----------|------------------------|-------------|
| Admin     | admin@library.com      | Admin@1234  |
| Librarian | librarian@library.com  | Lib@1234    |

Run `npm run seed` to create/reset these accounts.

## API Endpoints

### All Users
| Method | Endpoint           | Description          |
|--------|--------------------|----------------------|
| POST   | /api/auth/login    | User login           |
| POST   | /api/auth/register | Member registration  |
| GET    | /api/auth/profile  | Get own profile      |
| PATCH  | /api/auth/profile  | Update own profile   |
| GET    | /api/books         | Search / list books  |

### Member
| Method | Endpoint                  | Description              |
|--------|---------------------------|--------------------------|
| POST   | /api/borrow               | Borrow a book            |
| GET    | /api/borrow               | View own borrow history  |
| PATCH  | /api/borrow/:id/return    | Return a borrowed book   |
| PATCH  | /api/borrow/:id/renew     | Renew borrowing period   |

### Librarian
| Method | Endpoint               | Description                  |
|--------|------------------------|------------------------------|
| POST   | /api/catalog           | Add a new book               |
| PATCH  | /api/catalog/:id       | Update book details          |
| GET    | /api/borrow/overdue    | View all overdue borrowings  |
| GET    | /api/members           | View all members             |

### Admin
| Method | Endpoint                    | Description              |
|--------|-----------------------------|--------------------------|
| DELETE | /api/catalog/:id            | Delete a book            |
| PATCH  | /api/members/:id/status     | Suspend or activate member |

## Postman Testing

Import `Library_Management_API.postman_collection.json` into Postman.

**Recommended test order:**
1. Login - Admin / Librarian (seeded accounts)
2. Register Member → Login - Member
3. Search / List All Books
4. Add New Book (Librarian)
5. Borrow a Book (Member)
6. View Borrow History
7. Renew / Return
8. View Overdue (Librarian)
9. View Members
10. Suspend/Activate Member (Admin)
11. Delete Book (Admin)

All protected routes require: `Authorization: Bearer <token>`
