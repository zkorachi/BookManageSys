
request = require("supertest");
import { app } from '../index.js';
import { httpServer } from '../index.js';


/**
 * 
 *  ./book.test.js
  Register Mutation
    √ should create a new user                                                                                                                  
    √ should return error duplicate email                                                                                                       
  Login Mutation                                                                                                                                          
    √ should return an error credentials                                                                                                        
    √ should return an authentication token                                                                                                       
  book API
    √ should return error: publicationYear must be less than or equal to currentYear                                                              
    √ should create a new book                                                                                                                    
    √ should update an existing book                                                                                                              
    √ should return a list of books                                                                                                               
    √ should return a book by ID                                                                                                                  
    √ should delete an existing book     
 */



var authToken = ' ';


afterAll(async () => {
    httpServer.close();
});



// Test the register mutation
describe('Register Mutation', () => {
    it('should create a new user', async () => {
        const mutation = `
      mutation {
        register(
          input: {
            firstName: "John"
            lastName: "Doe"
            email: "johndoe@example.com"
            password: "password123"
          }
        ) {
          id
          firstName
          lastName
          email
        }
      }
    `;

        const response = await request(app)
            .post('/graphql')
            .send({ query: mutation })
            .set('Accept', 'application/json');
        //console.log(response.body.errors);
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('data');
        expect(response.body.data.register.email).toBe('johndoe@example.com');
    });
});

describe('Register Mutation', () => {
    it('should return error duplicate email', async () => {
        const mutation = `
      mutation {
        register(
          input: {
            firstName: "John"
            lastName: "Doe"
            email: "johndoe@example.com"
            password: "password123"
          }
        ) {
          id
          firstName
          lastName
          email
        }
      }
    `;

        const response = await request(app)
            .post('/graphql')
            .send({ query: mutation })
            .set('Accept', 'application/json');

        expect(response.status).toBe(200);
        //console.log(response.body.errors);
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('errors');
        expect(response.body.errors[0].message).toBe('Email already exists. Please choose a different email.');
    });
});

// Test the login mutation

describe('Login Mutation', () => {
    it('should return an error credentials', async () => {
        const mutation = `
      mutation {
        login(input: { email: "johndoe@example.com", password: "password1234" }) {
          token
          user {
            id
            firstName
            lastName
            email
          }
        }
      }
    `;

        const response = await request(app)
            .post('/graphql')
            .send({ query: mutation })
            .set('Accept', 'application/json');

        expect(response.status).toBe(200);
        //console.log(response.body.errors);
        expect(response.body).toHaveProperty('errors');
        expect(response.body.errors[0].message).toBe('Invalid email or password');
    });
});

describe('Login Mutation', () => {
    it('should return an authentication token', async () => {
        const mutation = `
      mutation {
        login(input: { email: "johndoe@example.com", password: "password123" }) {
          token
          user {
            id
            firstName
            lastName
            email
          }
        }
      }
    `;

        const response = await request(app)
            .post('/graphql')
            .send({ query: mutation })
            .set('Accept', 'application/json');

        expect(response.status).toBe(200);
        //console.log(response.body.errors);
        expect(response.body).toHaveProperty('data');
        expect(response.body.data.login.token).toBeTruthy();
        expect(response.body.data.login.user.email).toBe('johndoe@example.com');
        authToken = response.body.data.login.token;
    });
});



describe('book API', () => {

    var bookId = "1";


    it('should return error: publicationYear must be less than or equal to currentYear', async () => {
        const mutation = `
        mutation {
            createBook(input: {
              title: "New Book",
              author: "Author Name",
              publicationYear: 2080
            }) {
              id
              title
              author
              publicationYear
            }
          }
        `;
        const response = await request(app)
            .post('/graphql')
            .send({ query: mutation })
            .set('Accept', 'application/json')
            .set('Authorization', `${authToken}`);


        //console.log(response.body.errors);

        const currentYear = new Date().getFullYear();


        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('errors');
        expect(response.body.errors[0].message).toBe(`publicationYear must be less than or equal to ${currentYear}`);

    });

    it('should create a new book', async () => {
        const mutation = `
        mutation {
            createBook(input: {
              title: "New Book",
              author: "Author Name",
              publicationYear: 2000
            }) {
              id
              title
              author
              publicationYear
            }
          }
        `;
        const response = await request(app)
            .post('/graphql')
            .send({ query: mutation })
            .set('Accept', 'application/json')
            .set('Authorization', `${authToken}`);


        //console.log(response.body.errors);

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('data');
        expect(response.body.data.createBook).toHaveProperty('title', 'New Book');
        expect(response.body.data.createBook).toHaveProperty('author', 'Author Name');
        bookId = response.body.data.createBook.id;
    });

    it('should update an existing book', async () => {
        const mutation = `
          mutation {
            updateBook(id: "${bookId}", input: {title: "Updated Book", author: "New Author", publicationYear: 2000}) {
              id
              title
              author
            }
          }
        `;
        const response = await request(app)
            .post('/graphql')
            .send({ query: mutation })
            .set('Accept', 'application/json')
            .set('Authorization', `${authToken}`);
        // console.log(response.body.errors);
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('data');
        expect(response.body.data).toHaveProperty('updateBook');
        expect(response.body.data.updateBook).toHaveProperty('id', bookId);
        expect(response.body.data.updateBook).toHaveProperty('title', 'Updated Book');
        expect(response.body.data.updateBook).toHaveProperty('author', 'New Author');
    });

    it('should return a list of books', async () => {
        const query = `
        query {
          books {
            id
            title
            author
          }
        }
      `;
        const response = await request(app)
            .post('/graphql')
            .send({ query })
            .set('Accept', 'application/json')
            .set('Authorization', `${authToken}`);
        //console.log(response.body.errors);
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('data');
        expect(response.body.data).toHaveProperty('books');
        expect(response.body.data.books).toBeInstanceOf(Array);
    });

    it('should return a book by ID', async () => {
        const query = `
        query {
          book(id: "${bookId}") {
            id
            title
            author
          }
        }
      `;
        const response = await request(app)
            .post('/graphql')
            .send({ query })
            .set('Accept', 'application/json')
            .set('Authorization', `${authToken}`);
        //console.log(response.body.errors);
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('data');
        expect(response.body.data).toHaveProperty('book');
        expect(response.body.data.book).toHaveProperty('id', bookId);
        expect(response.body.data.book).toHaveProperty('title', 'Updated Book');
        expect(response.body.data.book).toHaveProperty('author', 'New Author');
    });

    it('should delete an existing book', async () => {
        const mutation = `
          mutation {
            deleteBook(id: "${bookId}") {
              id
              title
              author
            }
          }
        `;
        const response = await request(app)
            .post('/graphql')
            .send({ query: mutation })
            .set('Accept', 'application/json')
            .set('Authorization', `${authToken}`);

        //console.log(response.body.errors);
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('data');
        expect(response.body.data).toHaveProperty('deleteBook');
        expect(response.body.data.deleteBook).toHaveProperty('id', bookId);
        expect(response.body.data.deleteBook).toHaveProperty('title', 'Updated Book');
        expect(response.body.data.deleteBook).toHaveProperty('author', 'New Author');
    });


});


