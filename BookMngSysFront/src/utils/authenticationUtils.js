import jwt_decode from 'jwt-decode';

const TOKEN_KEY = 'accessToken';
const FULL_NAME = 'fullName';

export const setAccessToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const getAccessToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

export const removeAccessToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export const isAuthenticated = () => {
  const token = getAccessToken();
  if (token) {
    const decodedToken = jwt_decode(token);
    const currentTime = Date.now() / 1000;
    return decodedToken.exp > currentTime;
  }
  return false;
};

export const setUserFullName = (fullName) => {
  localStorage.setItem(FULL_NAME, fullName);
};

export const getUserFullName = () => {
  return localStorage.getItem(FULL_NAME);
};
