const Router = require('express');
const router = new Router();
const userRouter = require('./userRouter');
const brandRouter = require('./brandRouter');
const typeRouter = require('./typeRouter');
const deviceRouter = require('./deviceRouter');
const checkRole = require('../middleware/checkRole');

router.use('/user', userRouter);
router.use('/device', checkRole('ADMIN'), deviceRouter);
router.use('/type', checkRole('ADMIN'), typeRouter);
router.use('/brand', checkRole('ADMIN'), brandRouter);

module.exports = router;