import React, { useState } from 'react';
import AddBookForm from './AddBookForm';
import App from '../App';
import '../css/Book.css'; // Import the CSS file for the menu styles
import { MdMiscellaneousServices, MdOutlineList, MdHome, MdInfoOutline, MdOutlineCall } from 'react-icons/md';
import { isAuthenticated, removeAccessToken, getUserFullName } from '../utils/authenticationUtils';
import { clearCache } from '../utils/apolloClient'
import ReactDOM from 'react-dom/client';
import client from '../utils/apolloClient';
import { ApolloProvider } from '@apollo/client';

const Menu = ({ successMessage, setSuccessMessage, setRefresh }) => {
    const [showPopup, setShowPopup] = useState(false);
    const [showAboutPopup, setShowAboutPopup] = useState(false);
    const [showContactPopup, setShowContactPopup] = useState(false);
    const [showOtherPopup, setShowOtherPopup] = useState(false);

    const handleCreateBookClick = () => {
        setShowPopup(true);
    };

    const handlePopupClose = () => {
        setShowPopup(false);
    };

    const handleAboutPopupClose = () => {
        setShowAboutPopup(false);
    };

    const handleContactPopupClose = () => {
        setShowContactPopup(false);
    };

    const handleOtherPopupClose = () => {
        setShowOtherPopup(false);
    };

    const handleAboutClick = () => {
        setShowAboutPopup(true);
    };

    const handleContactClick = () => {
        setShowContactPopup(true);
    };

    const handleOtherClick = () => {
        setShowOtherPopup(true);
    };


    const handleLogoutClick = () => {
        // Implement your logout logic 
        removeAccessToken('accessToken');

        // Call setSuccessMessage to clear the success message
        setSuccessMessage('');

        clearCache();

        // Redirect to the login page or homepage
        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(
            <ApolloProvider client={client}>
                <React.StrictMode>
                    <App />
                </React.StrictMode>
            </ApolloProvider>
        );
    };

    return (
        <div className="menu">
            <button className='link-button-menu active' >
                <MdHome className="menu-icon" />
                Home
            </button>
            <button className='link-button-menu'>
                <MdOutlineList className="menu-icon" />
                Books
            </button>
            {!showPopup && !showOtherPopup && (
                <div className="dropdown">
                    <button className='link-button-menu'>
                        <MdMiscellaneousServices className="menu-icon" />
                        Services
                    </button>
                    <div className="submenu">
                        <button className='link-button-menu' onClick={handleCreateBookClick}>
                            Add Book
                        </button>
                        <button className='link-button-menu'  onClick={handleOtherClick}>
                            Others
                        </button>
                    </div>
                </div>
            )}
            <button className='link-button-menu' onClick={handleAboutClick}>
                <MdInfoOutline className="menu-icon" />
                About Us
            </button>
            <button className='link-button-menu'onClick={handleContactClick}>
                <MdOutlineCall className="menu-icon" />
                Contact
            </button>
            {!isAuthenticated() ? (
                <App />
            ) : (

                <button className='link-button-menu welcome-message'>
                    <span className="user-name">{getUserFullName()}</span>
                </button>
            )}
            {!isAuthenticated() ? (
                <App />
            ) : (

                <button className='link-button-menu logout-link'  onClick={handleLogoutClick}>
                    <span className="logout-link">Logout</span>
                </button>
            )}

            {showPopup && (
                <div className="modal-overlay">
                    <div className="modal">
                        <button className="close-button" onClick={handlePopupClose}>
                            Close
                        </button>
                        <br />
                        <div className="popup-content">
                            <AddBookForm
                                successMessage={successMessage}
                                setSuccessMessage={setSuccessMessage}
                                setRefresh={setRefresh}
                            />
                        </div>
                    </div>
                </div>
            )}

            {showAboutPopup && (
                <div className="modal-overlay">
                    <div className="modal">
                        <button className="close-button" onClick={handleAboutPopupClose}>
                            Close
                        </button>
                        <br />
                        <div className="popup-content">
                            <h2>About Us</h2>
                            <p>BOOK MANAGEMENT SYSTEM</p>
                        </div>
                    </div>
                </div>
            )}

            {showContactPopup && (
                <div className="modal-overlay">
                    <div className="modal">
                        <button className="close-button" onClick={handleContactPopupClose}>
                            Close
                        </button>
                        <br />
                        <div className="popup-content">
                            <h2>Contact</h2>
                            <p>Contact information</p>
                        </div>
                    </div>
                </div>
            )}

            {showOtherPopup && (
                <div className="modal-overlay">
                    <div className="modal">
                        <button className="close-button" onClick={handleOtherPopupClose}>
                            Close
                        </button>
                        <br />
                        <div className="popup-content">
                            <h2>Other Service</h2>
                            <p>You can add other services in the menu</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Menu;
