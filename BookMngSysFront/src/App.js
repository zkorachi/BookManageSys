import React from 'react';
import BookList from './Pages/BookList';
import { StateVariables } from './utils/stateVariables';
import { useQuery } from '@apollo/client';
import { GET_BOOKS } from './gqlMutations/queries';
import Menu from './Pages/Menu';
import LoginForm from './Pages/LoginForm';
import { isAuthenticated } from './utils/authenticationUtils';
import client from './utils/apolloClient';
import { ApolloProvider } from '@apollo/client';

function App() {

  const { successMessage, setSuccessMessage, errorMessage, setErrorMessage, refresh, setRefresh } = StateVariables();
  const { loading, error, data, refetch } = useQuery(GET_BOOKS);

  // Check if the user is authenticated
  if (!isAuthenticated()) {
    // Redirect to the login page or display a login form
    console.log('Not authenticated!!!!!!!!!');
    return <LoginForm />;
  }

  console.log('Authenticated!!!!!!!');

  return (
    <ApolloProvider client={client}>
      <div className="container">
        <h1 className="heading">Book Management System</h1>
        <br />
        <Menu
          setSuccessMessage={setSuccessMessage}
          successMessage={successMessage}
          setRefresh={setRefresh} />
        <br />
        {successMessage && <div className="success-message">{successMessage}</div>}
        {errorMessage && <div className="error-message">{errorMessage}</div>}
        <br />
        <BookList
          loading={loading}
          error={error}
          data={data}
          refetch={refetch}
          setSuccessMessage={setSuccessMessage}
          setErrorMessage={setErrorMessage}
          refresh={refresh}
          setRefresh={setRefresh} />
      </div>
    </ApolloProvider>
  );
}

export default App;