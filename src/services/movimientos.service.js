import * as movimientosRepository from '../repositories/movimientos.repository.js';
import * as productosRepository from '../repositories/productos.repository.js';
import { AppError } from '../utils/AppError.js';

export async function listarMovimientosDeProducto(productoId) {
  const producto = await productosRepository.obtenerProductoPorId(productoId);
  if (!producto) {
    throw new AppError('Producto no encontrado', 404, 'NO_ENCONTRADO');
  }
  return movimientosRepository.listarMovimientosDeProducto(productoId);
}

export async function registrarMovimiento(productoId, movimiento) {
  const { tipo, cantidad } = movimiento;

  const producto = await productosRepository.obtenerProductoPorId(productoId);
  if (!producto) {
    throw new AppError('Producto no encontrado', 404, 'NO_ENCONTRADO');
  }

  // regla de negocio: no se puede egresar mas stock del que hay disponible
  if (tipo === 'egreso' && cantidad > producto.stock_actual) {
    throw new AppError(
      `Stock insuficiente: hay ${producto.stock_actual} unidades y se intentan egresar ${cantidad}`,
      400,
      'STOCK_INSUFICIENTE'
    );
  }

  return movimientosRepository.registrarMovimiento(productoId, movimiento);
}
