import * as productosRepository from '../repositories/productos.repository.js';

export async function listarProductos() {
  return productosRepository.listarProductos();
}
export async function obtenerProductoPorId(id) {
  return productosRepository.obtenerProductoPorId(id);
}

export async function crearProducto(producto) {
  return productosRepository.crearProducto(producto);
}

export async function actualizarProducto(id, producto) {
  return productosRepository.actualizarProducto(id, producto);
}

export async function eliminarProducto(id) {
  return productosRepository.eliminarProducto(id);
}