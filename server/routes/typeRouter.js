const Router = require('express');
const router = new Router();
const TypeController = require('../controllers/typeController');
const checkRole = require('../middleware/checkRole');

router.post('/createType', checkRole('ADMIN'), TypeController.createType)
router.get('/getAllTypes', TypeController.getAllTypes)

module.exports = router;