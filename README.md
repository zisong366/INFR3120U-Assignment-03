# Assignment Tracker

## Project Description

Assignment Tracker is a web application designed to help students
organize their assignments, track deadlines, and monitor their
academic progress.

The application allows users to create, view, edit, and delete
assignments. Users can also manage assignment statuses and view
a dashboard that summarizes their academic workload.

## Features

- Create new assignments
- View all assignments
- Edit existing assignments
- Delete assignments
- Track assignment due dates
- Manage assignment statuses:
  - Pending
  - In Progress
  - Completed
- Dashboard displaying assignment statistics
- Responsive and user-friendly interface
- Persistent data storage using MongoDB Atlas

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- EJS
- Bootstrap
- HTML
- CSS
- JavaScript
- Git and GitHub
- AWS Elastic Beanstalk

## Project Structure

- config/ - Database connection configuration
- controllers/ - Application logic and CRUD operations
- models/ - Mongoose database schema
- routes/ - Application routing
- views/ - EJS templates and reusable partials
- public/ - CSS and static files
- app.js - Main application entry point
- package.json - Project dependencies and scripts

## Installation and Setup

1. Clone the GitHub repository:

   git clone https://github.com/zisong366/INFR3120U-Assignment-03.git

2. Navigate to the project directory.

3. Install the required dependencies:

   npm install

4. Create a .env file in the root directory with the
   following environment variables:

   PORT=3000
   MONGODB_URI=your_mongodb_connection_string

5. Start the application:

   npm start

6. Open the application in your browser:

   http://localhost:3000

## Database

The application uses MongoDB Atlas to store assignment
information, including:

- Assignment title
- Course name
- Due date
- Description
- Status

Mongoose is used to manage database connections and perform
Create, Read, Update, and Delete (CRUD) operations.

## Application Architecture

The application follows the Model-View-Controller (MVC)
architecture to separate database models, application logic,
routing, and user interface components.

## Cloud Deployment

The application is deployed using AWS Elastic Beanstalk.

Live Application:

http://infr3120u-assignment-03-env.eba-wdxberic.us-east-2.elasticbeanstalk.com

## GitHub Repository

https://github.com/zisong366/INFR3120U-Assignment-03

## Author

Jason (Zisong) Zhou

Ontario Tech University

INFR 3120U - Assignment 3

## Security

Database credentials are stored using environment variables.
The .env file and node_modules directory are excluded from
the GitHub repository using .gitignore.

## Code Resources and References

### Course Materials
- INFR 3120U - MEAN Stack Development Lecture Slides
- INFR 3120U - MongoDB Lecture Slides

### Additional Documentation
- Node.js: https://nodejs.org/docs/latest/api/
- Express.js: https://expressjs.com/
- Mongoose: https://mongoosejs.com/docs/
- MongoDB Atlas: https://www.mongodb.com/docs/atlas/
- EJS: https://ejs.co/
- Bootstrap: https://getbootstrap.com/
- AWS Elastic Beanstalk:
  https://docs.aws.amazon.com/elasticbeanstalk/
- GitHub: https://docs.github.com/