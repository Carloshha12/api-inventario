import * as movimientosService from '../services/movimientos.service.js';

export async function listarMovimientosDeProducto(req, res) {
  const movimientos = await movimientosService.listarMovimientosDeProducto(req.params.id);
  res.json(movimientos);
}

export async function registrarMovimiento(req, res) {
  const resultado = await movimientosService.registrarMovimiento(req.params.id, req.body);
  res.status(201).json(resultado);
}
