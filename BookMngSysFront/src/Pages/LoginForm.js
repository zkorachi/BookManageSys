import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { LOGIN_USER } from '../gqlMutations/queries';
import App from '../App';
import { setAccessToken, setUserFullName } from '../utils/authenticationUtils';
import { updateClientToken } from '../utils/apolloClient';
import client from '../utils/apolloClient';
import { ApolloProvider } from '@apollo/client';
import RegistrationForm from './AddUserForm';

function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showRegisterForm, setShowRegisterForm] = useState(false);


    const [login, { loading, error }] = useMutation(LOGIN_USER, {
        onCompleted: (data) => {
            const { token, user } = data.login;

            setAccessToken(token);
            console.log(user);
            console.log(data);
            updateClientToken();

            // Extract the user's name from the response
            const { firstName, lastName } = user;
            const fullName = `${firstName} ${lastName}`;

            // Set the user's name in the state
            setUserFullName(fullName);

            // Reset the form
            setEmail('');
            setPassword('');
            return <App />;
        },
        onError: () => {
            //setSuccessMessage('');
            //alert('Invalid credentials: Invalid Email or Password');
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        login({ variables: { email, password } });
    };

    const handleRegisterClick = () => {
        setShowRegisterForm(true);
    };

    const handleLoginFormClose = () => {
        setShowRegisterForm(false);
    };
    return (
        <ApolloProvider client={client}>
            <div className="login-form-container">
                <form className="Reg-login-form" onSubmit={handleSubmit}>
                    <h2>Login</h2>
                    {error && error.message === 'Failed to fetch' && (
                        <div className="error-message">
                            Error: Failed to fetch. Maybe the backend server is down
                        </div>
                    )}

                    {error && error.message !== 'Failed to fetch' && (
                        <div className="error-message">
                            Invalid credentials: Invalid Email or Password
                        </div>
                    )}
                    <div>
                        <label>Email:</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label>Password:</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" disabled={loading}>Login</button>
                    <p>Don't have an account? <button onClick={handleRegisterClick} className="register-link link-button" >Register here</button></p>

                </form>

                {showRegisterForm && (
                    <div className="modal-overlay">
                        <div className="modal">
                            <button className="close-button" onClick={handleLoginFormClose}>
                                Close
                            </button>
                            <br />
                            <div className="popup-content">
                                <RegistrationForm setShowRegisterForm={setShowRegisterForm} />
                            </div>
                        </div>
                    </div>
                )}
            </div></ApolloProvider>
    );
}

export default LoginForm;
