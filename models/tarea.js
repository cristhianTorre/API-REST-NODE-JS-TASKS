const db = require('../config/database');

exports.getAllTareas = function(callback) {
    db.query('SELECT * FROM tareas', callback);
};

exports.getTareaById = function(id, callback) {
    db.query('SELECT * FROM tareas WHERE id = ?', [id], callback);
};

exports.createTarea = function(newTarea, callback) {
    db.query('INSERT INTO tareas SET ?', newTarea, callback);
};

exports.updateTarea = function(id, updatedTarea, callback) {
    db.query('UPDATE tareas SET ? WHERE id = ?', [updatedTarea, id], callback);
};

exports.deleteTarea = function(id, callback) {
    db.query('INSERT INTO tareas_eliminadas SELECT * FROM tareas WHERE id = ?', [id], (err, result) => {
        if (err) return callback(err);
        db.query('DELETE FROM tareas WHERE id = ?', [id], callback);
    });
    // db.query('DELETE FROM tareas WHERE id = ?', [id], callback);
};