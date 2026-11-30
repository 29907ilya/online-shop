const ApiError = require('../error/apiError')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {User, Basket} = require('../models/models');
const generateJwt = (id, email, role) => {
    return jwt.sign(
        {id, email, role}, 
        process.env.SECRET_KEY, 
        {expiresIn: process.env.EXPIRES_IN}
    );
}

class UserController {
    async registration(req, res, next) {
        try {
        const {email, password, role} = req.body;
        if (!email || !password) {
            return next(ApiError.badRequest('Email or password is not provided'))
        }
        const candidate = await User.findOne({where: {email}});
        if (candidate) {
            return next(ApiError.badRequest('User with this email already exists'))
        }
        const hashPassword = await bcrypt.hash(password, 5);
        const user = await User.create({email, password: hashPassword, role});
        const basket = await Basket.create({userId: user.id});
        const token = generateJwt(user.id, user.email, user.role);
        return res.json({token});
        } catch (error) {
            next(ApiError.badRequest(error.message))
        }
    }
        
    async login(req, res, next) {
        try {
        const {email, password} = req.body;
        const user = await User.findOne({where: {email}})
        if (!user) {
            return next(ApiError.badRequest('User with this email not found'))
        }
        const comparePassword = await bcrypt.compare(password, user.password);
        if (!comparePassword) {
            return next(ApiError.badRequest('Invalid password'))
        }
        const token = generateJwt(user.id, user.email, user.role);
        return res.json({token});
        } catch (error) {
            res.status(403).json(error.message)
        }
    }

    async checkAuth(req, res, next) {
        const {id, email, role} = req.user;
        const token = generateJwt(id, email, role);
        return res.json({token});
    }
}

module.exports = new UserController();