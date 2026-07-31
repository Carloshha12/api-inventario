import * as productosRepository from '../repositories/productos.repository.js';
import { AppError } from '../utils/AppError.js';

export async function listarProductos() {
  return productosRepository.listarProductos();
}

export async function obtenerProductoPorId(id) {
  const producto = await productosRepository.obtenerProductoPorId(id);
  if (!producto) {
    throw new AppError('Producto no encontrado', 404, 'NO_ENCONTRADO');
  }
  return producto;
}

export async function crearProducto(producto) {
  return productosRepository.crearProducto(producto);
}

export async function actualizarProducto(id, producto) {
  const actualizado = await productosRepository.actualizarProducto(id, producto);
  if (!actualizado) {
    throw new AppError('Producto no encontrado', 404, 'NO_ENCONTRADO');
  }
  return actualizado;
}

export async function eliminarProducto(id) {
  const eliminado = await productosRepository.eliminarProducto(id);
  if (!eliminado) {
    throw new AppError('Producto no encontrado', 404, 'NO_ENCONTRADO');
  }
  return eliminado;
}
