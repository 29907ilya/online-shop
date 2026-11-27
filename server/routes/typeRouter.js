const Router = require('express');
const router = new Router();
const TypeController = require('../controllers/typeController');

router.post('/createType', TypeController.createType)
router.get('/getAllTypes', TypeController.getAllTypes)

module.exports = router;