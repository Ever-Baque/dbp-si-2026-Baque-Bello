const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const productos = [
  { id: 1, nombre: 'Teclado mecánico', precio: 45.0 },
  { id: 2, nombre: 'Mouse inalámbrico', precio: 20.5 }
];

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de Clase 10 - Mi primer backend funcionando correctamente',
    autor: 'Ever Andres Baque Teran'
  });
});

app.get('/api/productos', (req, res) => {
  res.json(productos);
});

app.post('/api/productos', (req, res) => {
  const { nombre, precio } = req.body;
  if (!nombre || typeof precio !== 'number') {
    return res.status(400).json({
      error: 'Debe enviar "nombre" (texto) y "precio" (número)'
    });
  }

  const nuevoProducto = {
    id: productos.length + 1,
    nombre: String(nombre).trim(),
    precio
  };
  productos.push(nuevoProducto);
  res.status(201).json(nuevoProducto);
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
