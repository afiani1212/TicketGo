const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const { username, password, role } = req.body;
    try {
        const hash = await bcrypt.hash(password, 10);
        db.query(
            "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
            [username, hash, role || 'user'],
            (err, result) => {
                if (err) return res.status(500).json({ message: err.message });
                res.status(201).json({ message: "User registered" });
            }
        );
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.login = (req, res) => {
    const { username, password } = req.body;
    db.query("SELECT * FROM users WHERE username = ?", [username], async (err, result) => {
        if (err) return res.status(500).json({ message: err.message });
        if (!result[0]) return res.status(404).json({ message: "User not found" });

        const match = await bcrypt.compare(password, result[0].password);
        if (!match) return res.status(401).json({ message: "Wrong password" });

        const token = jwt.sign(
            { id: result[0].id, role: result[0].role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );
        res.json({ token, user: { id: result[0].id, username: result[0].username, role: result[0].role } });
    });
};
