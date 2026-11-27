class ApiError extends Error {
    constructor(statusCode, message) {
        super();
        this.statusCode = statusCode;
        this.message = message;
    }

    static badRequest(message) {
        return new ApiError(404, message);
    }

    static forbidden(message) {
        return new ApiError(403, message);
    }

    static internalError(message) {
        return new ApiError(500, message);
    }
}

module.exports = ApiError;