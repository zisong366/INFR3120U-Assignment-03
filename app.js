const express = require('express');
const path = require('path');
require('dotenv').config();

// Import authentication packages
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const passport = require('./config/passport');

// Import database connection
const connectDB = require('./config/db');

// Import routes
const assignmentRoutes = require('./routes/assignments');
const authRoutes = require('./routes/auth');

// Initialize Express
const app = express();

// Trust cloud deployment proxy
app.set('trust proxy', 1);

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

// Configure sessions
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI
    }),
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Make authenticated user available to EJS
app.use(function(req, res, next) {
    res.locals.user = req.user || null;
    next();
});

// Home page route
app.get('/', function(req, res) {
    res.render('index');
});

// Authentication routes
app.use('/auth', authRoutes);

// Assignment routes
app.use('/assignments', assignmentRoutes);

// Server port
const PORT = process.env.PORT || 3000;

// Connect to MongoDB before starting the server
connectDB().then(function() {
    app.listen(PORT, function() {
        console.log('Server is running on port ' + PORT);
    });
}).catch(function(err) {
    console.error('MongoDB connection failed:', err);
});