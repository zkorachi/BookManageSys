import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { CREATE_BOOK } from '../gqlMutations/queries';
import '../css/Book.css'; // Import the CSS file for the form styles

import { StateVariables } from '../utils/stateVariables';
import { saveBook } from '../gqlMutations/handleMutationBook';

const AddBookForm = ({ successMessage, setSuccessMessage, setRefresh }) => {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [publicationYear, setPublicationYear] = useState('');
    const { errorMessage, setErrorMessage } = StateVariables();
    const [addBookMutation] = useMutation(CREATE_BOOK);

    const saveNewBook = saveBook(addBookMutation, setSuccessMessage, title, setTitle, author, setAuthor, publicationYear, setPublicationYear, setErrorMessage, setRefresh);


    const handleFormSubmit = (event) => {
        event.preventDefault();
        setErrorMessage(''); // Clear any previous error message
        saveNewBook();
    };

    return (
        <form onSubmit={handleFormSubmit} className="add-book-form">
            <h2>Add New Book</h2>
            {successMessage && <div className="success-message">{successMessage}</div>}
            {errorMessage && <div className="error-message">{errorMessage}</div>}
            <br></br>
            <div className="form-group">
                <label>Title:</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>
            <div className="form-group">
                <label>Author:</label>
                <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} required />
            </div>
            <div className="form-group">
                <label>Publication Year:</label>
                <input
                    type="text"
                    value={publicationYear}
                    onChange={(e) => setPublicationYear(e.target.value)}
                    required
                />
            </div>
            <button type="submit">Add Book</button>
        </form>
    );
};

export default AddBookForm;
