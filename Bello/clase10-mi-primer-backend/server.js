const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const tareas = [
  { id: 1, titulo: 'Configurar cuenta de GitHub y Git local', completada: true },
  { id: 2, titulo: 'Crear servidor backend con Express', completada: true },
  { id: 3, titulo: 'Subir práctica al repositorio grupal', completada: false }
];

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de Clase 10 - Mi primer backend funcionando correctamente',
    autor: 'Jackie Leandro Quijije Bello'
  });
});

app.get('/api/tareas', (req, res) => {
  res.json(tareas);
});

app.get('/api/tareas/:id', (req, res) => {
  const id = Number(req.params.id);
  const tarea = tareas.find((t) => t.id === id);
  if (!tarea) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }
  res.json(tarea);
});

app.post('/api/tareas', (req, res) => {
  const { titulo, completada = false } = req.body;
  if (!titulo || typeof titulo !== 'string' || !titulo.trim()) {
    return res.status(400).json({
      error: 'Debe enviar "titulo" como texto no vacío'
    });
  }

  const nuevaTarea = {
    id: tareas.length > 0 ? Math.max(...tareas.map((t) => t.id)) + 1 : 1,
    titulo: titulo.trim(),
    completada: Boolean(completada)
  };
  tareas.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
