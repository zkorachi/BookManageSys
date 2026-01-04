Project Name
This is a backend project for a book management system.

---> Technologies Used

The technologies used in this project are:

Node.js: A JavaScript runtime built on the Chrome V8 engine that allows developers to run JavaScript on the server-side.
Express: A fast, unopinionated, minimalist web framework for Node.js.
Apollo Server Express: A fully-featured GraphQL server for Express that allows developers to build and deploy GraphQL APIs quickly.
Prisma: A modern database toolkit that provides an ORM and a type-safe database client for Node.js and TypeScript.
Yup: A JavaScript schema validation library that allows developers to validate objects and structures against a schema.
Project Structure

---> The project structure is as follows:

index.js: The main file of the project that starts the Express server, initializes the Prisma client, defines the GraphQL schema, and sets up the Apollo Server.
package.json: The package file that contains the dependencies, scripts, and metadata of the project.

---> Additional Notes
The project uses Prisma to interact with the database and validate the input data using Yup.
The GraphQL schema defines the Book type, the Query type with two queries to get a list of all books or a single book by its ID, and the Mutation type with three mutations to create, update, or delete a book.
The project is configured to run on port 4000 by default, and the GraphQL endpoint is available at http://localhost:4000/graphql.
Getting Started


---> Validation and Error Handling
Proper validation and error handling are implemented in the backend APIs to ensure data integrity and provide meaningful error messages. The server validates incoming requests, enforces data constraints, and returns appropriate error responses in case of failures.

---> To get started with the project, follow these steps:

Clone the repository to your local machine.
Install the dependencies by running npm install in the project directory.
Set up the database by creating a new MySQL database and configuring the database URL in the datasource section of the Prisma schema file (prisma/schema.prisma).
Run the database migration by running npx prisma migrate dev in the project directory.
Start the server by running npm start or node index.js in the project directory.
Use a tool like GraphQL Playground to explore the GraphQL API at http://localhost:4000/graphql.


