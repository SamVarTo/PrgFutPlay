const express = require('express');
const app = express();
const cors = require('cors');

app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5174'
}));

// Rutas del sistema
const productosRouter = require('./routes/productos.routes');
app.use('/api/productos', productosRouter);

const usuariosRouter = require('./routes/usuarios.routes');
app.use('/api/usuarios', usuariosRouter);

const reservasRouter = require('./routes/reservas.routes');
app.use('/api/reservas', reservasRouter);

module.exports = app;