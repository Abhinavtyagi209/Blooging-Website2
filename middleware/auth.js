const { setToken } = require("../service/Authentication.js");

function check(cookieName) {
    return (req, res, next) => {
        const token = req.cookies[cookieName];
        if (!token) {
            return next(); 
        }

        try {
            const userPayload = setToken(token);
            req.user = userPayload;
        } catch (error) {
            console.error("Auth check error:", error.message);
        }

        return next();
    };
}

module.exports = { check };
