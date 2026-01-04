import express from 'express';
import { server } from './server.js';

/**Create a new instance of the Express app: */
export const app = express();

const port = 4000;

// Apply the Apollo server middleware to the Express app

async function startApolloServer() {
  await server.start();
  server.applyMiddleware({ app });
}

startApolloServer();


// Start the server
export const httpServer = app.listen({ port: port }, () => {
  console.log(`Server ready at http://localhost:${port}${server.graphqlPath}`);

});

