const db = require('../config/database');

exports.existsUsuario = function(usuario, callback) {
    db.query('SELECT usuario FROM usuarios WHERE usuario = ?', [usuario], callback);
}

exports.logginUsuario = function(usuario, password, callback) {
    db.query('SELECT usuario FROM usuarios WHERE usuario = ? AND contrasena = ?', [usuario, password], callback);
};