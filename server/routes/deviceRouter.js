const Router = require('express');
const router = new Router();
const DeviceController = require('../controllers/deviceController');

router.post('/createDevice', DeviceController.createDevice)
router.get('/getAllDevices', DeviceController.getAllDevices)
router.get('/getOneDevice/:id', DeviceController.getOneDevice)

module.exports = router;
