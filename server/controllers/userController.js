const ApiError = require('../error/apiError')

class UserController {
    async registration(req, res) {

    }
    async login(req, res) {

    }
    async checkAuth(req, res, next) {
        const { id } = req.query
        console.log(5555555, req.query)
        if (!id) {
            return next(ApiError.badRequest('No id provided'))
        }
        res.json(id)
    }
}

module.exports = new UserController();