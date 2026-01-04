import { ApolloServer } from 'apollo-server-express';
import { PrismaClient } from '@prisma/client';
import { gql } from 'apollo-server-express';
import { verify } from 'jsonwebtoken';
import dotenv from 'dotenv';
import _ from 'lodash';
// Import your resolvers and type definitions
import { resolvers as bookResolvers, typeDefs as bookTypeDefs } from './schema/bookSchema.js';
import { resolvers as userResolvers, typeDefs as userTypeDefs } from './schema/userSchema.js';


dotenv.config();

const prisma = new PrismaClient();


// Merge the resolvers and type definitions
const mergedResolvers = _.merge(bookResolvers, userResolvers);
const mergedTypeDefs = gql`
  ${bookTypeDefs}
  ${userTypeDefs}
`;


export const server = new ApolloServer({
  typeDefs: mergedTypeDefs,
  resolvers: mergedResolvers,
  context: ({ req }) => {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (token) {
      try {

        // Verify and decode the JWT token
        const decoded = verify(token, process.env.JWT_SECRET);

        // Extract the user ID from the decoded token
        const userId = decoded.userId;

        // Pass the user ID and Prisma client to the resolvers
        return { userId, prisma, req };
      } catch (error) {
        throw new Error('Invalid or expired token');
      }
    }

    // If no token is provided, only pass the Prisma client to the resolvers
    return { prisma, req };
  },
  debug: true, // Enable verbose logging
});