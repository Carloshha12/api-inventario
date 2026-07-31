import { AppError } from '../utils/AppError.js';

export function errorHandler(err, req, res, next) {
  // Errores propios: ya traen su statusCode y codigo
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: { mensaje: err.message, codigo: err.codigo },
    });
  }

  // Violacion de UNIQUE en Postgres (ej: sku duplicado) -> 409
  if (err.code === '23505') {
    return res.status(409).json({
      error: { mensaje: 'Ya existe un registro con ese valor unico', codigo: 'DUPLICADO' },
    });
  }

  // Violacion de CHECK en Postgres (ej: precio < 0, stock < 0) -> 400
  if (err.code === '23514') {
    return res.status(400).json({
      error: { mensaje: 'Algun valor no cumple las restricciones de la base', codigo: 'DATOS_INVALIDOS' },
    });
  }

  // Cualquier otro error no previsto -> 500
  console.error(err);
  return res.status(500).json({
    error: { mensaje: 'Error interno del servidor', codigo: 'ERROR_INTERNO' },
  });
}
