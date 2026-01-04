import { gql } from '@apollo/client';


export const GET_BOOKS = gql`
  query {
    books {
      id
      title
      author
      publicationYear
    }
  }
`;


export const CREATE_BOOK = gql`
  mutation CreateBook($input: BookInput!) {
    createBook(input: $input) {
      id
      title
      author
      publicationYear
      createdAt
      updatedAt
    }
  }
`;

export const UPDATE_BOOK = gql`
  mutation UpdateBook($id: ID!, $input: BookInput!) {
    updateBook(id: $id, input: $input) {
      id
      title
      author
      publicationYear
      createdAt
      updatedAt
    }
  }
`;

export const DELETE_BOOK = gql`
  mutation DeleteBook($id: ID!) {
    deleteBook(id: $id) {
      id
      title
      author
      publicationYear
      createdAt
      updatedAt
    }
  }
`;

/**********User Queries */


export const REGISTER_USER = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      id
      firstName
      lastName
      email
      createdAt
      updatedAt
    }
  }
`;


export const LOGIN_USER = gql`
  mutation Login($email: String!, $password: String!) {
    login(input: { email: $email, password: $password }) {
      token
      user {
        id
        firstName
        lastName
        email
        createdAt
        updatedAt
      }
    }
  }
`;



