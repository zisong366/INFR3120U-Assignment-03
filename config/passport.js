const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;

// Google authentication
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL,
    state: true
}, function(accessToken, refreshToken, profile, done) {
    const user = {
        id: profile.id,
        displayName: profile.displayName,
        provider: 'google'
    };

    return done(null, user);
}));

// GitHub authentication
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL,
    state: true
}, function(accessToken, refreshToken, profile, done) {
    const user = {
        id: profile.id,
        displayName: profile.displayName || profile.username,
        provider: 'github'
    };

    return done(null, user);
}));

// Serialize user
passport.serializeUser(function(user, done) {
    done(null, user);
});

// Deserialize user
passport.deserializeUser(function(user, done) {
    done(null, user);
});

// Export Passport
module.exports = passport;