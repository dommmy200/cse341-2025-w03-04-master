const PORT = 3777;

const express = require('express');
const mongodb = require('./db/db');
const bodyParser = require('body-parser');
const passport = require('passport');
const GithubStrategy = require('passport-github2').Strategy;
const session = require('express-session');

const app = express();

app.use(express.json());

app.use(
  session({
    secret: 'TLtJSIlZkleKdF0QnhXvhnGpezQZ3YZSB5oogsb6LnS5EtKAoIqF3RdN0h74b1af',
    resave: false,
    saveUninitialized: true
  })
);

app.use(passport.initialize());
app.use(passport.session());

passport.use(
  new GithubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: process.env.CALLBACK_URL
    },
    (accessToken, refreshToken, profile, done) => { return done(null, profile); }
  )
)

passport.serializeUser((user, done) => { done(null, user); });
passport.deserializeUser((user, done) => { done(null, user); });

app.get(
  '/auth/github/callback',
  passport.authenticate('github', {failureRedirect: '/api-docs', session: false}),
  (req,res) => {
    req.session.user = req.user;
    res.redirect('/');
  });

app.get('/login', passport.authenticate('github'), (req,res) => {});
app.use('/', require('./routes'));

mongodb.initDb((err) => {
  if(err) {
    console.log(`Following error encountered when connecting to Mongo: ${err}`);
  } else {
    console.log(`Connected to MongoDB succesfully`);
    app.listen(PORT, () => { console.log(`Application listening on port: ${PORT}`)})
  }
});
