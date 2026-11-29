const express = require('express');
const path = require('path');
require('dotenv').config();

// Import database connection
const connectDB = require('./config/db');

// Import assignment routes
const assignmentRoutes = require('./routes/assignments');

// Initialize Express
const app = express();

// Configure EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve custom CSS
app.use(express.static(path.join(__dirname, 'public')));

// Serve Bootstrap CSS
app.use('/bootstrap', express.static(
    path.join(__dirname, 'node_modules', 'bootstrap', 'dist')
));

// Process form data
app.use(express.urlencoded({ extended: true }));

// Home page route
app.get('/', function(req, res) {
    res.render('index');
});

// Assignment routes
app.use('/assignments', assignmentRoutes);

// Server port
const PORT = process.env.PORT || 3000;

// Connect to MongoDB before starting the server
connectDB().then(function() {
    app.listen(PORT, function() {
        console.log('Server is running on port ' + PORT);
    });
});