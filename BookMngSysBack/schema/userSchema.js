import { gql } from 'apollo-server-express';
import { hash, compare } from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';


dotenv.config();

const typeDefs = gql`
  type User {
    id: ID!
    firstName: String!
    lastName: String!
    email: String!
    password: String!
    createdAt: String!
    updatedAt: String!
  }

  input UserInput {
    firstName: String!
    lastName: String!
    email: String!
    password: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  input RegisterInput {
    firstName: String!
    lastName: String!
    email: String!
    password: String!
  }

  input LoginInput {
    email: String!
    password: String!
  }

  type Mutation {
    register(input: RegisterInput!): User!
    login(input: LoginInput!): AuthPayload!
  }

  type Query {
    user(id: ID!): User!
  }
`;

const resolvers = {
  Query: {
    user: async (parent, { id }, { prisma }) => {
      return prisma.user.findUnique({ where: { id } });
    },
  },
  Mutation: {
    register: async (parent, { input }, { prisma }) => {
      const { firstName, lastName, email, password } = input;

      try {
        // Hash the password
        const hashedPassword = await hash(password, 10);

        // Create the user in the database
        const user = await prisma.user.create({
          data: {
            firstName,
            lastName,
            email,
            password: hashedPassword,
          },
        });

        return user;
      } catch (error) {
        if (error.code === 'P2002' && error.meta?.target === 'User_email_key') {
          throw new Error('Email already exists. Please choose a different email.');
        }

        // Re-throw the error if it's not a unique constraint violation
        throw error;
      }
    },
    login: async (parent, { input }, { prisma }) => {
      const { email, password } = input;

      // Find the user by email
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Compare passwords
      const passwordMatch = await compare(password, user.password);
      if (!passwordMatch) {
        throw new Error('Invalid email or password');
      }

      // Generate JWT token
      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });


      // Return the token and user in the auth payload
      return {
        token,
        user,
      };
    },
  },
};

export { typeDefs, resolvers };
