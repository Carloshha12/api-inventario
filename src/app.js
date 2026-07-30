import express from 'express';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ nombre: 'Inventario API', version: '1.0.0' });
});

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

export default app;
