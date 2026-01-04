import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { getAccessToken } from './authenticationUtils';

// Create an HTTP link
const httpLink = createHttpLink({
  uri: 'http://localhost:4000/graphql', // Replace with your GraphQL endpoint
});

// Set the authorization headers
const authLink = setContext((_, { headers }) => {
  const accessToken = getAccessToken();

  console.log(accessToken);

  return {
    headers: {
      ...headers,
      Authorization: accessToken ? `${accessToken}` : '',
    },
  };
});

// Create the Apollo Client
const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache({ addTypename: false }),
});


export const updateClientToken = () => {
  client.resetStore(); // Reset Apollo Client cache to apply the updated token
};

export const clearCache = () => {
  client.clearStore();
};

export default client;
