const jwt = require("jsonwebtoken")

const authmidlleware = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if(!token) {
            return res.status(200).json({message: "no token"})
        }

        const decoded =  await jwt.verify(token, process.env.JWT_TOKEN)
        req.userId = decoded.userId;
        next();
    } catch (error) {
        return res.status(401).json({message: "invalid token"})
    }
}

module.exports = authmidlleware;