const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api', require('./routes'));

app.get('/', (req, res) => {
  res.json({
    message: 'API de Tareas funcionando',
    endpoints: {
      tasks: 'GET /api/tasks',
      create: 'POST /api/tasks',
      update: 'PUT /api/tasks/:id',
      delete: 'DELETE /api/tasks/:id'
    }
  });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Ruta no encontrada' });
});

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));