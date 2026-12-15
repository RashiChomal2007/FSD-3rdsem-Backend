
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

// Create Express application
const app = express();

// Define GraphQL schema
const schema = buildSchema(`
    type Query {
        hello: String
        student: Student
    }

    type Student {
        id: Int
        name: String
        course: String
        year: Int
    }
`);

// Student data
const studentData = {
    id: 1,
    name: "Rashi",
    course: "B.Tech CSE",
    year: 2
};

// Define resolver functions
const root = {
    hello: () => {
        return "Hello from GraphQL API!";
    },
    student: () => {
        return studentData;
    }
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(4000, () => {
    console.log('GraphQL server running at http://localhost:4000/graphql');
});
