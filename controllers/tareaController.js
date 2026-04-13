const Tarea = require('../models/tarea');

exports.getAllTareas = function(req, res) {
    Tarea.getAllTareas((err, tareas) => {
        if (err) throw err;
        res.json(tareas);
    });
};

exports.getTareaById = function(req, res) {
    Tarea.getTareaById(req.params.id, (err, tarea) => {
        if (err) throw err;
        res.json(tarea);
    });
};

exports.createTarea = function(req, res) {
    const newTarea = {
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        usuario_creacion: "CAMILO",
        fecha_creacion: new Date().toISOString().split('T')[0],
        hora_creacion: new Date().toLocaleTimeString('en-GB', { 
            hour12: false 
        }),
        completada: "NO"
    };

    Tarea.createTarea(newTarea, (err, result) => {
        if (err) throw err;
        res.json({ message: 'Tarea created successfully' });
    });
};

exports.updateTarea = function(req, res) {
    const updatedTarea = {
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        completada: req.body.completada,
        usuario_modificacion: "CAMILO",
        fecha_modificacion: new Date().toISOString().split('T')[0],
        hora_modificacion: new Date().toLocaleTimeString('en-GB', { 
            hour12: false 
        }),
    };

    Tarea.updateTarea(req.body.id, updatedTarea, (err, result) => {
        if (err) throw err;
        res.json({ message: 'Tarea updated successfully' });
    });
};

exports.deleteTarea = function(req, res) {
    Tarea.deleteTarea(req.params.id, (err, result) => {
        if (err) throw err;
        res.json({ message: 'Tarea deleted successfully' });
    });
};