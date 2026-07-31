import * as movimientosRepository from '../repositories/movimientos.repository.js';
import * as productosRepository from '../repositories/productos.repository.js';
import { AppError } from '../utils/AppError.js';

const TIPOS_VALIDOS = ['ingreso', 'egreso'];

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

  if (!TIPOS_VALIDOS.includes(tipo)) {
    throw new AppError(
      `tipo debe ser uno de: ${TIPOS_VALIDOS.join(', ')}`,
      400,
      'DATOS_INVALIDOS'
    );
  }

  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    throw new AppError('cantidad debe ser un numero entero mayor a 0', 400, 'DATOS_INVALIDOS');
  }

  if (tipo === 'egreso' && cantidad > producto.stock_actual) {
    throw new AppError(
      `Stock insuficiente: hay ${producto.stock_actual} unidades y se intentan egresar ${cantidad}`,
      400,
      'STOCK_INSUFICIENTE'
    );
  }

  return movimientosRepository.registrarMovimiento(productoId, movimiento);
}
