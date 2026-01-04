import React, { useState, useEffect, useCallback } from 'react';
import { useMutation } from '@apollo/client';
import { DELETE_BOOK, UPDATE_BOOK } from '../gqlMutations/queries';
import '../css/Book.css';
import { deleteBook, updateBook } from '../gqlMutations/handleMutationBook';
import LoginForm from './LoginForm';
import { clearCache } from '../utils/apolloClient';

const BookList = ({ loading, error, data, refetch, setSuccessMessage, setErrorMessage, refresh, setRefresh }) => {
  const [deleteBookMutation] = useMutation(DELETE_BOOK);
  const [updateBookMutation] = useMutation(UPDATE_BOOK);
  const [currentPage, setCurrentPage] = useState(1);
  const [booksPerPage] = useState(7);
  const [editBook, setEditBook] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateCategories, setDateCategories] = useState({
    all: true,
    less2010: false,
    between2010and2018: false,
    more2018: false,
  });
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [dateCategoriesFlag, setDateCategoriesFlag] = useState(false);

  const handleDeleteBook = deleteBook(deleteBookMutation, setSuccessMessage, setErrorMessage, setRefresh);
  const update = updateBook(updateBookMutation, setSuccessMessage, setEditBook, editBook, setErrorMessage, setRefresh);

  const filterBooks = useCallback((query, categories) => {
    const lowercaseQuery = query.toLowerCase();
    const filtered = data.books.filter((book) => {
      const isMatchingQuery =
        book.title.toLowerCase().includes(lowercaseQuery) ||
        book.author.toLowerCase().includes(lowercaseQuery) ||
        book.publicationYear.toString().includes(lowercaseQuery);

      if (categories.all) {
        return isMatchingQuery;
      } else {
        if (categories.less2010 && book.publicationYear <= 2010) {
          return isMatchingQuery;
        } else if (
          categories.between2010and2018 &&
          book.publicationYear > 2010 &&
          book.publicationYear <= 2018
        ) {
          return isMatchingQuery;
        } else if (categories.more2018 && book.publicationYear > 2018) {
          return isMatchingQuery;
        }
      }

      return false;
    });

    setFilteredBooks(filtered);
  }, [data]);



  useEffect(() => {
    if (data) {
      filterBooks(searchQuery, dateCategories); // Update the filtered books when data changes
    }
  }, [data, searchQuery, dateCategories, filterBooks]); // Include filterBooks as a dependency


  useEffect(() => {
    if (refresh) {
      refetch(); // Trigger a re-fetch of the data when 'refresh' state changes
      setRefresh(false); // Reset the 'refresh' state to false after re-fetching
    }
  }, [refresh, refetch, setRefresh]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleUpdateBook = (book) => {
    setEditBook(book);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setEditBook((prevBook) => ({ ...prevBook, [name]: value }));
    if (name === 'searchQuery') {
      setSearchQuery(value);
      filterBooks(value, dateCategories);
    }
  };

  const handleDateCategoryChange = (event) => {
    const { name, checked } = event.target;
    setDateCategories((prevCategories) => ({
      ...prevCategories,
      [name]: checked,
    }));
    setDateCategoriesFlag(true); // Set the flag to true when date categories change
    filterBooks(searchQuery, {
      ...dateCategories,
      [name]: checked,
    });

  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await update();
      refetch(); // Trigger a re-fetch of the data
      filterBooks(searchQuery, dateCategories);
    } catch (error) {
      console.log('Error occurred:', error);
      // Handle the error accordingly
    }
  };



  if (loading) {
    return <div className='success-message'>Loading...</div>;
  }

  if (error) {
    if (error.message === 'Authentication required') {
      clearCache();
      return <LoginForm />;
    } else if (error.message ==='Failed to fetch'){
      clearCache();
      return <div className='error-message'>Error: {error.message}, My be backend server is down</div>;
    }else{
      clearCache();
      return <div className='error-message'>Error: {error.message}</div>;
    }
  }

  // Calculate pagination range
  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const booksToDisplay = (searchQuery || dateCategoriesFlag) ? filteredBooks : data.books;
  const books = booksToDisplay.slice(indexOfFirstBook, indexOfLastBook);

  return (
    <div>
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Search by Title, Author or Publication Year"
          name="searchQuery"
          value={searchQuery}
          onChange={handleInputChange}
        />
      </div>
      <div className="checkbox-container">
        <label>Publication Year : &nbsp;&nbsp;</label>
        <label>
          <input
            type="checkbox"
            name="all"
            checked={dateCategories.all}
            onChange={handleDateCategoryChange}
          />
          All Dates &nbsp;&nbsp;
        </label>
        <label>
          <input
            type="checkbox"
            name="less2010"
            checked={dateCategories.less2010}
            onChange={handleDateCategoryChange}
          />
          Equal or Less than 2010 &nbsp;&nbsp;
        </label>
        <label>
          <input
            type="checkbox"
            name="between2010and2018"
            checked={dateCategories.between2010and2018}
            onChange={handleDateCategoryChange}
          />
          Between 2010 and 2018 &nbsp;&nbsp;
        </label>
        <label>
          <input
            type="checkbox"
            name="more2018"
            checked={dateCategories.more2018}
            onChange={handleDateCategoryChange}
          />
          More than 2018
        </label>
      </div>
      <br></br>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th width="50%">Title</th>
              <th width="20%">Author</th>
              <th width="15%">Publication Year</th>
              <th width="9%">Edit</th>
              <th width="8%">Delete</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td data-label="Title" className="book-title">
                  {editBook && editBook.id === book.id ? (
                    <input
                      type="text"
                      name="title"
                      value={editBook.title}
                      onChange={handleInputChange}
                    />
                  ) : (
                    book.title
                  )}
                </td>
                <td data-label="Author" className="book-author">
                  {editBook && editBook.id === book.id ? (
                    <input
                      type="text"
                      name="author"
                      value={editBook.author}
                      onChange={handleInputChange}
                    />
                  ) : (
                    book.author
                  )}
                </td>
                <td data-label="Publication Year" className="book-publication-year">
                  {editBook && editBook.id === book.id ? (
                    <input
                      type="text"
                      name="publicationYear"
                      value={editBook.publicationYear}
                      onChange={handleInputChange}
                    />
                  ) : (
                    book.publicationYear
                  )}
                </td>
                <td>
                  {editBook && editBook.id === book.id ? (
                    <>
                      <button type="submit" className="button" onClick={handleSubmit} data-label="Save">
                        💾
                      </button>
                      <button onClick={() => setEditBook(null)} className="button" data-label="Cancel">❌</button>
                    </>
                  ) : (
                    <button className="update-button" onClick={() => handleUpdateBook(book)}>
                      ✏️
                    </button>
                  )}
                </td>
                <td>
                  <button className="delete-button" onClick={() => handleDeleteBook(book.id)}>
                    <img src={require('../svg/delete-button.svg').default} alt="Delete" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="pagination">
        {Array.from({ length: Math.ceil(booksToDisplay.length / booksPerPage) }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => handlePageChange(index + 1)}
            className={currentPage === index + 1 ? 'active' : ''}
            style={currentPage === index + 1 ? { backgroundColor: '#d479ad', color: 'white' } : null}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BookList;
