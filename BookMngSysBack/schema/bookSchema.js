import { schema } from './schemaValidation.js';
import { gql } from 'apollo-server-express';
import { verifyToken } from '../authenticationUtils.js'; // Import the function to verify the JWT token

const typeDefs = gql`
  type Book {
    id: ID!
    title: String!
    author: String!
    publicationYear: Int!
    createdAt: String!
    updatedAt: String!
  }

  type Query {
    books: [Book]
    book(id: ID!): Book!
  }

  input BookInput {
    id: ID
    title: String!
    author: String!
    publicationYear: Int!
  }

  type Mutation {
    createBook(input: BookInput!): Book
    updateBook(id: ID!, input: BookInput!): Book!
    deleteBook(id: ID!): Book!
  }
`;

const resolvers = {
  Query: {
    books: async (parent, args, { prisma, req }) => {

      // Verify the JWT token
      const userId = verifyToken(req.headers.authorization);

      // Only authenticated users can access books
      if (!userId) {
        console.log('Authentication required');
        throw new Error('Authentication required');
      }

      const books = await prisma.book.findMany({
        orderBy: {
          createdAt: 'desc',
        },
      });
      return books;
    },
    book: async (parent, { id }, { prisma, req }) => {
      // Verify the JWT token
      const userId = verifyToken(req.headers.authorization);

      // Only authenticated users can access books
      if (!userId) {
        throw new Error('Authentication required');
      }

      return prisma.book.findUnique({ where: { id } });
    },
  },
  Mutation: {
    createBook: async (parent, { input }, { prisma, req }) => {
      // Verify the JWT token
      const userId = verifyToken(req.headers.authorization);

      // Only authenticated users can create books
      if (!userId) {
        console.log('Only authenticated users can create books');
        throw new Error(err.errors.join(', '));
      }

      console.log('Creating a new book:', input);

      try {
        await schema.validate(input);

        const newBook = await prisma.book.create({ data: input });

        console.log('New book created:', newBook);

        return newBook;
      } catch (err) {
        console.error('Error creating book:', err);
        throw new Error(err.errors.join(', '));
      }
    },
    updateBook: async (parent, { id, input }, { prisma, req }) => {
      // Verify the JWT token
      const userId = verifyToken(req.headers.authorization);

      // Only authenticated users can update books
      if (!userId) {
        throw new Error('Authentication required');
      }

      try {
        await schema.validate(input);
        const data = { ...input, updatedAt: new Date() };
        return prisma.book.update({ where: { id }, data });
      } catch (err) {
        throw new Error(err.errors.join(', '));
      }
    },
    deleteBook: async (parent, { id }, { prisma, req }) => {
      // Verify the JWT token
      const userId = verifyToken(req.headers.authorization);

      // Only authenticated users can delete books
      if (!userId) {
        throw new Error('Authentication required');
      }

      try {
        return prisma.book.delete({ where: { id } });
      } catch (err) {
        throw new Error(err.errors.join(', '));
      }
    },
  },
};

export { typeDefs, resolvers };
