const express = require('express');
const router = express.Router();
let tasks = require('./data.js');

const getNextId = () => {
  if (tasks.length === 0) return 1;
  return Math.max(...tasks.map(t => t.id)) + 1;
};

router.get('/tasks', (req, res) => {
  res.json({ success: true, data: tasks });
});

router.get('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ success: false, message: 'Tarea no encontrada' });
  res.json({ success: true, data: task });
});

router.post('/tasks', (req, res) => {
  const { titulo, descripcion, completada } = req.body;
  if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
    return res.status(400).json({ success: false, message: 'El campo titulo es obligatorio y debe ser texto' });
  }
  if (!descripcion || typeof descripcion !== 'string' || descripcion.trim() === '') {
    return res.status(400).json({ success: false, message: 'El campo descripcion es obligatorio y debe ser texto' });
  }
  let completadaBool = false;
  if (completada !== undefined) {
    if (typeof completada !== 'boolean') {
      return res.status(400).json({ success: false, message: 'completada debe ser booleano' });
    }
    completadaBool = completada;
  }
  const newTask = {
    id: getNextId(),
    titulo: titulo.trim(),
    descripcion: descripcion.trim(),
    completada: completadaBool
  };
  tasks.push(newTask);
  res.status(201).json({ success: true, message: 'Tarea creada', data: newTask });
});

router.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Tarea no encontrada' });
  const { titulo, descripcion, completada } = req.body;
  if (titulo !== undefined) {
    if (typeof titulo !== 'string' || titulo.trim() === '') {
      return res.status(400).json({ success: false, message: 'titulo debe ser texto no vacío' });
    }
    tasks[index].titulo = titulo.trim();
  }
  if (descripcion !== undefined) {
    if (typeof descripcion !== 'string' || descripcion.trim() === '') {
      return res.status(400).json({ success: false, message: 'descripcion debe ser texto no vacío' });
    }
    tasks[index].descripcion = descripcion.trim();
  }
  if (completada !== undefined) {
    if (typeof completada !== 'boolean') {
      return res.status(400).json({ success: false, message: 'completada debe ser booleano' });
    }
    tasks[index].completada = completada;
  }
  res.json({ success: true, message: 'Tarea actualizada', data: tasks[index] });
});

router.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: 'Tarea no encontrada' });
  const deleted = tasks.splice(index, 1);
  res.json({ success: true, message: 'Tarea eliminada', data: deleted[0] });
});

module.exports = router;