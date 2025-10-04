const express = require('express');
const cors = require('cors');
require('dotenv').config();

// 1. CORRECCIÓN: Ajuste las rutas de importación.
//    Asegúrese de que el archivo 'habitaciones.js' se encuentre dentro de la carpeta 'routes'.

// Importar rutas
const habitacionesRoutes = require('./routes/habitaciones');
// const usuariosRoutes = require('./routes/usuarios'); 
// const reservasRoutes = require('./routes/reservas');
// const pagosRoutes = require('./routes/pagos');

const app = express();

// Middleware
// 2. USO DE CORS: Esto es correcto y previene el error de comunicación con el frontend.
app.use(cors()); 
app.use(express.json()); // Permite a Express leer JSON en el cuerpo de las peticiones

// Usar rutas
app.use('/api/habitaciones', habitacionesRoutes);
// app.use('/api/usuarios', usuariosRoutes);
// app.use('/api/reservas', reservasRoutes);
// app.use('/api/pagos', pagosRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});