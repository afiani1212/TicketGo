const jwt = require('jsonwebtoken');
require('dotenv').config();

function mustLogin(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "Unauthorized" });

    const token = authHeader.split(' ')[1];
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ message: "Invalid token" });
        req.user = decoded;
        next();
    });
}

function mustAdmin(req, res, next) {
    mustLogin(req, res, () => {
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: "Forbidden: Admins only" });
        }
        next();
    });
}

module.exports = { mustLogin, mustAdmin };
