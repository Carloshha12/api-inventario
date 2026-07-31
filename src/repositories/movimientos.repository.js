import { pool } from '../config/db.js';

const COLUMNAS_MOVIMIENTOS = 'id, producto_id, tipo, cantidad, motivo, created_at';

export async function listarMovimientosDeProducto(productoId) {
  const resultado = await pool.query(
    `SELECT ${COLUMNAS_MOVIMIENTOS} FROM movimientos
     WHERE producto_id = $1
     ORDER BY created_at DESC`,
    [productoId]
  );
  return resultado.rows;
}

// Registra el movimiento y actualiza el stock del producto en una sola transaccion:
// o se guardan las dos operaciones, o no se guarda ninguna.
export async function registrarMovimiento(productoId, movimiento) {
  const { tipo, cantidad, motivo } = movimiento;
  const signo = tipo === 'ingreso' ? 1 : -1;

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const movimientoInsertado = await client.query(
      `INSERT INTO movimientos (producto_id, tipo, cantidad, motivo)
       VALUES ($1, $2, $3, $4)
       RETURNING ${COLUMNAS_MOVIMIENTOS}`,
      [productoId, tipo, cantidad, motivo ?? null]
    );

    const productoActualizado = await client.query(
      `UPDATE productos
       SET stock_actual = stock_actual + $1, updated_at = now()
       WHERE id = $2
       RETURNING id, sku, nombre, stock_actual, stock_minimo`,
      [signo * cantidad, productoId]
    );

    await client.query('COMMIT');

    return {
      movimiento: movimientoInsertado.rows[0],
      producto: productoActualizado.rows[0],
    };
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}
