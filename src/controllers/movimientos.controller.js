import * as movimientosService from '../services/movimientos.service.js';

export async function listarMovimientosDeProducto(req, res) {
  const id = req.params.id;
  const movimientos = await movimientosService.listarMovimientosDeProducto(id);
  res.json(movimientos);
}

export async function registrarMovimiento(req, res) {
  const id = req.params.id;
  const resultado = await movimientosService.registrarMovimiento(id, req.body);
  res.status(201).json(resultado);
}
