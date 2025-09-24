const router = require('express').Router();

const vgController = require('../controllers/vg');
const validation = require('../middleware/validation');
const auth = require('../middleware/authenticate');

router.get('/', vgController.videoGames);
router.get('/:id', auth.isAuthenticated, vgController.videoGame);
router.post('/', auth.isAuthenticated,  validation.saveVideoGame, vgController.createVideoGame);
router.delete('/:id', auth.isAuthenticated, vgController.deleteVideoGame);
router.put('/:id', auth.isAuthenticated, validation.saveVideoGame, vgController.updateVideoGame);

module.exports = router;
