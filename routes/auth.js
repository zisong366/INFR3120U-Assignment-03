const express = require('express');
const router = express.Router();
const passport = require('../config/passport');

// Display login page
router.get('/login', function(req, res) {
    res.render('login');
});

// Google authentication
router.get('/google', passport.authenticate('google', {
    scope: ['profile', 'email']
}));

// Google callback
router.get('/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/auth/login'
    }),
    function(req, res) {
        res.redirect('/assignments');
    }
);

// GitHub authentication
router.get('/github', passport.authenticate('github', {
    scope: ['user:email']
}));

// GitHub callback
router.get('/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/auth/login'
    }),
    function(req, res) {
        res.redirect('/assignments');
    }
);

// Logout
router.get('/logout', function(req, res, next) {
    req.logout(function(err) {
        if (err) {
            return next(err);
        }

        res.redirect('/');
    });
});

module.exports = router;