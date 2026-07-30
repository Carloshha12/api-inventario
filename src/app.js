import express from 'express';
import apiRoutes from './routes/index.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ nombre: 'Inventario API', version: '1.0.0' });
});

app.get('/health', (req, res) => {
  res.json({ ok: true });
});
// el use se usa para indicar que todas las rutas que comiencen con /api van a ser manejadas por apiRoutes, que es el enrutador principal de la aplicación. Esto permite organizar las rutas de manera modular y mantener el código más limpio y fácil de mantener.
app.use('/api', apiRoutes);

export default app;
