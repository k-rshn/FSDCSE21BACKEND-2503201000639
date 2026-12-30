const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();
const PORT = process.env.PORT || 4000;

// Sample data (in-memory)
const students = [
  { id: '1', name: 'Aarav', course: 'CSE' },
  { id: '2', name: 'Diya', course: 'IT' }
];

const schema = buildSchema(`
  type Student {
    id: ID
    name: String
    course: String
  }

  type Query {
    hello: String
    students: [Student]
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, course: String!): Student
  }
`);

const root = {
  hello: () => 'Welcome to GraphQL API',
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id),
  addStudent: ({ name, course }) => {
    const newStudent = {
      id: String(students.length + 1),
      name,
      course
    };
    students.push(newStudent);
    return newStudent;
  }
};

app.use(
  '/graphql',
  graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
  })
);

if (require.main === module) {
  app.listen(PORT, () => console.log(`GraphQL server running at http://localhost:${PORT}/graphql`));
}

module.exports = { app, students };
