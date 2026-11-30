module.exports = function getToken(req) {
    const header = req.headers.authorization?.trim()
    if (!header) {
        return null
    }
    const token = header.split(/\s+/).pop()?.replace(/^["']|["']$/g, '')
    if (!token || token.toLowerCase() === 'bearer') {
        return null
    }
    return token
}
