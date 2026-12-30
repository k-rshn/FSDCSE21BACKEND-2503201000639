# Assignment 2 – RESTful API with Express and MongoDB (CRUD)

## Student Details
- **Roll Number:** 2503201000639
- **Technologies:** Node.js, Express.js, MongoDB, Mongoose

## Endpoints
| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/students` | Add a student |
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get one student |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

## Setup & Run
```bash
npm install
node server.js
```

## Example JSON Body (POST / PUT)
```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "rollno": 101
}
```
