import { pool } from '../config/db.js';
const COLUMNASProductos = `id, sku, nombre, descripcion, precio,
  stock_actual, stock_minimo, activo, created_at, updated_at`;
export async function listarProductos() {
  const resultado = await pool.query(`SELECT ${COLUMNASProductos} FROM productos ORDER BY id`);
  return resultado.rows;
}
export async function obtenerProductoPorId(id) {
  
  // usamos $1 para indicar que vamos a pasar un parametro en la consulta sin pasar directamente el valor, evitando asi inyecciones SQL

  const resultado = await pool.query(`SELECT ${COLUMNASProductos} FROM productos WHERE id = $1`, [id]);
  return resultado.rows[0];
}

export async function crearProducto(producto) {
  const { sku, nombre, descripcion, precio, stock_actual, stock_minimo } = producto;
  const resultado = await pool.query(
    `INSERT INTO productos (sku, nombre, descripcion, precio, stock_actual, stock_minimo)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${COLUMNASProductos}`,
    [sku, nombre, descripcion, precio, stock_actual, stock_minimo]
  );
  return resultado.rows[0];
}

export async function actualizarProducto(id, producto) {
  const { sku, nombre, descripcion, precio, stock_actual, stock_minimo } = producto;
  const resultado = await pool.query(
    `UPDATE productos
     SET sku = $1, nombre = $2, descripcion = $3, precio = $4,
         stock_actual = $5, stock_minimo = $6, updated_at = now()
     WHERE id = $7
     RETURNING ${COLUMNASProductos}`,
    [sku, nombre, descripcion, precio, stock_actual, stock_minimo, id]
  );
  return resultado.rows[0];
}

export async function eliminarProducto(id) {
  const resultado = await pool.query(
    `UPDATE productos
     SET activo = false, updated_at = now()
     WHERE id = $1
     RETURNING ${COLUMNASProductos}`,
    [id]
  );
  return resultado.rows[0];
}