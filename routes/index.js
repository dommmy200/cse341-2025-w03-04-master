const router = require('express').Router();
const auth = require('../middleware/authenticate');

router.get('/', auth.isAuthenticated, (req,res) => {
  res.send("Hello world");
});

router.use('/video-games', require('./vg'))

router.use('/', require('./swagger'));

module.exports = router;
