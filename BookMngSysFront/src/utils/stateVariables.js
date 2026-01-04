import { useState } from 'react';
export const StateVariables = () => {
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState(null);
  const [refresh, setRefresh] = useState(false); // New state variable for refreshing the page


  return { successMessage, setSuccessMessage, errorMessage, setErrorMessage, refresh, setRefresh };
};



