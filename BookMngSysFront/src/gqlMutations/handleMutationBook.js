const updateBook = (updateBookMutation, setSuccessMessage, setEditBook, editBook, setErrorMessage, setRefresh) => () => {
  const { title, author, publicationYear } = editBook;

  return new Promise((resolve, reject) => {
    updateBookMutation({
      variables: {
        id: editBook.id,
        input: {
          title,
          author,
          publicationYear: parseInt(publicationYear),
        },
      },
    })
      .then(() => {
        setSuccessMessage('Book updated successfully.');
        setEditBook(null);
        setTimeout(() => {
          setSuccessMessage('');
        }, 5000);

        setRefresh(true); // Set the 'refresh' state to true to trigger a re-render

        resolve(); // Resolve the promise after successful update
      })
      .catch((error) => {
        console.error('Error updating book:', error);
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
          setErrorMessage('An error occurred while updating the book.');
        }

        setTimeout(() => {
          setErrorMessage('');
        }, 15000);

        console.log('Server response:', error.networkError?.result);

        reject(error); // Reject the promise with the error
      });
  });
};



const saveBook = (addBookMutation, setSuccessMessage, title, setTitle, author, setAuthor, publicationYear, setPublicationYear, setErrorMessage, setRefresh) => () => {
  addBookMutation({
    variables: {
      input: {
        title,
        author,
        publicationYear: parseInt(publicationYear), // Convert to integer,
      },
    },
  })
    .then(() => {
      // Reset form fields
      setTitle('');
      setAuthor('');
      setPublicationYear('');
      setSuccessMessage('Book added successfully.');
      setTimeout(() => {
        setSuccessMessage('');
      }, 5000);

      setRefresh(true); // Set the 'refresh' state to true to trigger a re-render        
      console.log('Book added successfully.');
    })
    .catch((error) => {
      console.error('Error adding book:', error);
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
        setErrorMessage('An error occurred while adding the book.');
      }

      setTimeout(() => {
        setErrorMessage('');
      }, 15000);

      console.log('Server response:', error.networkError?.result);
    });
};

const deleteBook = (deleteBookMutation, setSuccessMessage, setErrorMessage, setRefresh) => (bookId) => {
  deleteBookMutation({
    variables: { id: bookId },
    update: (cache) => {
      // Update the cache after successful deletion
      cache.modify({
        fields: {
          books: (existingBooks, { readField }) => {
            return existingBooks.filter(
              (bookRef) => bookId !== readField('id', bookRef)
            );
          },
        },
      });
    },
  })
    .then(() => {
      // Handle successful deletion
      console.log('Book deleted:', bookId);
      setSuccessMessage('Book deleted successfully.');
      // Remove success message after 15 seconds
      setTimeout(() => {
        setSuccessMessage('');
      }, 15000);

      setRefresh(true); // Set the 'refresh' state to true to trigger a re-render
    })
    .catch((error) => {
      // Handle deletion error
      setErrorMessage('Error deleting book:', error);
      console.error('Error deleting book:', error);
    });
};


export { deleteBook, updateBook, saveBook };


