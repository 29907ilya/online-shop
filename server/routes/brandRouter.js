const Router = require('express');
const router = new Router();
const BrandController = require('../controllers/brandController');

router.post('/createBrand', BrandController.createBrand)
router.get('/getAllBrands', BrandController.getAllBrands)

module.exports = router;
