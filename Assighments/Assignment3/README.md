# Assignment 3 – Basic GraphQL API using Express

## Student Details
- **Roll Number:** 2503201000639
- **Technologies:** Node.js, Express.js (`express@4`), GraphQL (`graphql@15`), `express-graphql@0.12`

## Setup & Run
```bash
npm install
node server.js
```
Open `http://localhost:4000/graphql` in your browser to use GraphiQL.

## Sample Queries & Mutation
```graphql
{ hello }

{ students { id name course } }

{ student(id: "1") { name course } }

mutation {
  addStudent(name: "Rohan", course: "ECE") {
    id
    name
    course
  }
}
```
