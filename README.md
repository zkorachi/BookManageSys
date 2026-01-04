Book Management Application
====================================
====================================

Welcome to the Book Management Application! This application allows you to manage and keep track of your book collection. You can view a list of books, search for specific books, edit book details, delete books, and navigate through pagination.

Getting Started
==================
To use the Book Management Application, follow the steps below:

Prerequisites
==================
Ensure that you have a modern web browser installed (e.g., Google Chrome, Mozilla Firefox).

Installation
==================

---Clone the repository to your local machine using the following command:
git clone https://github.com/your-username/book-management-app.git

---Navigate to the project directory (Backend):
cd BookMngSys/BookMngSysBack

---Install the required dependencies using npm or yarn:
npm install
or
yarn install

---Usage
Start the development server:
npm start
or
yarn start
Open your web browser and visit http://localhost:4000 to access the Book Management Application.

---Navigate to the project directory (Frontend):
cd BookMngSys/BookMngSysFront

---Install the required dependencies using npm or yarn:
npm install
or
yarn install

---Usage
Start the development server:
npm start
or
yarn start
Open your web browser and visit http://localhost:3000 to access the Book Management Application.

Features
==================
View a list of books with details such as title, author, and publication year.
Search for books by title, author, or publication year.
Edit the details of a book, including the title, author, and publication year.
Delete unwanted books from the collection.
Navigate through the pagination to browse multiple pages of books.
Authentication and Authorization
The Book Management Application implements authentication and authorization to ensure secure access and protect your data.
Please sign up or log in using your credentials to access the application.



License
==================
This project is licensed under the MIT License.



Project Structure
==================

.\BookMngSys

This repository contains the project structure for the Book Management System (BookMngSys) application. The project consists of a front-end application (BookMngSysFront) and a back-end application (BookMngSysBack).


BookMngSys
├── BookMngSysBack
│   ├── .babelrc
│   ├── .env
│   ├── .gitignore
│   ├── authenticationUtils.js
│   ├── index.js
│   ├── package.json
│   ├── prisma
│   │   ├── migrations
│   │   │   └── migration_lock.toml
│   │   └── schema.prisma
│   ├── README.txt
│   ├── schema
│   │   ├── bookSchema.js
│   │   ├── schemaValidation.js
│   │   └── userSchema.js
│   └── test
│       └── book.test.js
└── BookMngSysFront
    ├── .gitignore
    ├── package.json
    ├── public
    │   ├── icon.png
    │   ├── index.html
    │   ├── manifest.json
    │   └── robots.txt
    ├── README.md
    └── src
        ├── App.js
        ├── css
        │   ├── App.css
        │   ├── Book.css
        │   └── index.css
        ├── gqlMutations
        │   ├── handleMutationBook.js
        │   └── queries.js
        ├── index.js
        ├── Pages
        │   ├── AddBookForm.js
        │   ├── AddUserForm.js
        │   ├── BookList.js
        │   ├── LoginForm.js
        │   └── Menu.js
        ├── svg
        │   ├── delete-button.svg
        │   └── update-button.svg
        └── utils
            ├── apolloClient.js
            ├── authenticationUtils.js
            ├── stateVariables.js
            ├── reportWebVitals.js
            └── setupTests.js




The directory structure is organized as follows:

--BookMngSysBack: Contains the back-end application files.

•	.babelrc: Babel configuration file for JavaScript transpilation.
•	.env: Environment configuration file.
•	.gitignore: Git ignore file.
•	index.js: Entry point for the back-end application.
•	server.js: Express server configuration.
•	package.json: Package configuration file.
•	prisma: Directory containing Prisma related files.
•	migrations: Directory for database migrations.
•	schema.prisma: Prisma schema definition file.
•	userSchema.js: User schema definition.
•	bookSchema.js: Book schema definition.
•	schemaValidation.js: Schema validation functions.
•	authenticationUtils.js: Utility functions for authentication.
•	book.test.js: Unit tests for book-related functionality using JEST.
•	README.txt: README file for the back-end application.



--BookMngSysFront: Contains the front-end application files.

•	.gitignore: Git ignore file.
•	package.json: Package configuration file.
•	public: Directory containing public files.
•	icon.png: Application icon.
•	index.html: HTML template for the application.
•	manifest.json: Web app manifest file.
•	robots.txt: Robots.txt file for search engine crawling.
•	README.md: README file for the front-end application.
•	src: Directory containing source files.
•	index.js: Entry point for the front-end application.
•	App.js: Main application component.
•	AddBookForm.js: Component for adding a book.
•	AddUserForm.js: Component for adding a user.
•	LoginForm.js: Component for the login form.
•	BookList.js: Component for displaying a list of books.
•	Menu.js: Component for the menu.
•	App.css: CSS styles for the App component.
•	Book.css: CSS styles for the Book component.
•	index.css: CSS styles for the index.html file.
•	stateVariables.js: state variables used in the application.
•	handleMutationBook.js: Functions for handling book mutations.
•	queries.js: GraphQL queries.
•	apolloClient.js: Apollo Client configuration.
•	authenticationUtils.js: Authentication-related functions.
•	reportWebVitals.js: Reporting of web performance metrics.
•	setupTests.js: Configuration file for unit tests.
•	svg: Directory containing SVG files for icons.
•	delete-button.svg: Delete button icon.
•	update-button.svg: Update button icon.



Technologies Used
==================

The BookMngSys project utilizes the following technologies:

Front-end:

React: JavaScript library for building user interfaces.
Apollo Client: GraphQL client for fetching data.
HTML and CSS: Markup and styling languages for web development.

Back-end:

Node.js: JavaScript runtime for server-side development.
Express: Web application framework for Node.js.
Prisma: Database toolkit and ORM (Object-Relational Mapping) for Node.js.
GraphQL: Query language for APIs.


Additional Notes
==================
This project is structured as a full-stack application with separate front-end and back-end directories.
The front-end application is built with React and uses Apollo Client to communicate with the GraphQL API provided by the back-end.
The back-end application is built with Node.js and Express, using Prisma as the ORM and GraphQL for defining and querying the API.
Make sure to install the required dependencies by running npm install in both the BookMngSysBack and BookMngSysFront directories before running the applications.

Refer to the individual README.md files within each directory for specific instructions on how to run and configure each application.


Acknowledgements
==================
The Book Management Application is built with React and Apollo Client.
We would like to express our gratitude to the open-source community for their contributions and libraries that made this project possible.
Thank you for using the Book Management Application! We hope it enhances your book management experience. Enjoy managing your collection!

Feel free to reach out if you have any further questions 😊!








