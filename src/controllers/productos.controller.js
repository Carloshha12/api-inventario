import * as productosService from '../services/productos.service.js';

export async function listarProductos(req, res) {
  const productos = await productosService.listarProductos();
  res.json(productos);
}

export async function obtenerProductoPorId(req, res) {
  const id = req.params.id;
  const producto = await productosService.obtenerProductoPorId(id);
  res.json(producto);
}

export async function crearProducto(req, res) {
  const producto = await productosService.crearProducto(req.body);
  res.status(201).json(producto);
}

export async function actualizarProducto(req, res) {
  const id = req.params.id;
  const producto = await productosService.actualizarProducto(id, req.body);
  res.json(producto);
}

export async function eliminarProducto(req, res) {
  const id = req.params.id;
  const producto = await productosService.eliminarProducto(id);
  res.json(producto);
}
