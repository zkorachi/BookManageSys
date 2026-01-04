import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';


dotenv.config();

export const verifyToken = (token) => {
  if (!token) {
    console.log('No token provided');
    return null; // No token provided
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded.userId; // Extract the user ID from the token payload
  } catch (error) {
    console.log('Invalid or expired token');
    return null; // Invalid token
  }
};
