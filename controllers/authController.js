const Auth = require('../models/auth');

exports.register = function(req, res) {
    const { usuario, contrasena } = req.body;
    Auth.existsUsuario(usuario, (err, results) => {
        if (err) throw err;
        if (results.length > 0) {
            return res.status(400).json({ message: 'Usuario already exists' });
        }
    });
};

exports.login = function(req, res) {
    const { usuario, contrasena } = req.body;
    Auth.logginUsuario(usuario, contrasena, (err, results) => {
        if (err) throw err;
        if (results.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
    });
    res.json({ message: 'Login successful' });
};