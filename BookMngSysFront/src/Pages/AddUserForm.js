import { useMutation } from '@apollo/client';
import React, { useState } from 'react';
import { REGISTER_USER } from '../gqlMutations/queries';
import '../css/Book.css'; // Import the CSS file for the form styles
import { StateVariables } from '../utils/stateVariables';

const RegistrationForm = ({ setShowRegisterForm }) => {

    const { successMessage, setSuccessMessage, errorMessage, setErrorMessage } = StateVariables();

    const handleClosePopup = () => {
        setShowRegisterForm(false);
    };

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
    });

    const [registerUser, { loading, err }] = useMutation(REGISTER_USER);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        setErrorMessage('');
        e.preventDefault();
        registerUser({ variables: { input: formData } })
            .then((response) => {
                // Handle successful registration
                console.log('User registered:', response.data.register);
                // Reset the form
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    password: '',
                });


                setSuccessMessage(<span>User Registred: <button onClick={handleClosePopup} className="register-link link-button">Login here</button></span>);

            })
            .catch((error) => {
                // Handle registration error
                console.error('Error adding user:', error);
                if (error.graphQLErrors.length > 0) {
                    // Server-side GraphQL error
                    const serverErrorMessage = error.graphQLErrors[0].message;
                    const serverErrorExtensions = error.graphQLErrors[0].extensions;
                    setErrorMessage(`Server Error: ${serverErrorMessage}`);
                    console.log('Server Error Extensions:', serverErrorExtensions);
                } else if (error.networkError && error.networkError.statusCode === 400) {
                    // Handle specific HTTP status code (400 Bad Request)
                    setErrorMessage('Bad Request: Invalid data or parameters.');
                } else if (error.networkError) {
                    // Other network errors
                    const networkErrorMessage = error.networkError.message;
                    setErrorMessage(`Network error: ${networkErrorMessage}`);
                } else {
                    // Other errors
                    setErrorMessage('An error occurred while adding the user.');
                }

                setTimeout(() => {
                    setErrorMessage('');
                }, 15000);

                console.log('Server response:', error.networkError?.result);
                console.log(err);
            });
    };

    return (
        <div>
            <form onSubmit={handleSubmit} className="Reg-login-form" >
                <h2>Registration Form</h2>

                <br />
                {successMessage && <div className="success-message">{successMessage}</div>}
                {errorMessage && <div className="error-message">{errorMessage}</div>}
                <br />
                <div>
                    <label htmlFor="firstName">First Name:</label>
                    <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label htmlFor="lastName">Last Name:</label>
                    <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit">Register</button>
            </form>
            {loading && <p>Loading...</p>}
        </div>
    );
};

export default RegistrationForm;
