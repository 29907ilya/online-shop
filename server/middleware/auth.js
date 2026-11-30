const jwt = require('jsonwebtoken');
const getToken = require('./getToken');

module.exports = function(req, res, next) {
    if (req.method === 'OPTIONS') {
        return next()
    }
    try {
        const token = getToken(req)
        if (!token) {
            return res.status(401).json({message: 'Unauthorized'})
        }
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({message: 'Unauthorized'})
    }
}
