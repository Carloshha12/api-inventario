import { AppError } from '../utils/AppError.js';

const TIPOS_DE_MOVIMIENTO = ['ingreso', 'egreso'];

// Estos middlewares validan la FORMA del body (campos presentes y del tipo correcto).
// Las reglas que necesitan consultar la base, como el stock disponible, van en el service.
function lanzarSiHayErrores(errores) {
  if (errores.length > 0) {
    throw new AppError(errores.join(', '), 400, 'DATOS_INVALIDOS');
  }
}

export function validarProducto(req, res, next) {
  const errores = [];
  const { sku, nombre, precio, stock_actual, stock_minimo } = req.body;

  if (!sku || sku.trim() === '') errores.push('sku es obligatorio');
  if (!nombre || nombre.trim() === '') errores.push('nombre es obligatorio');
  if (typeof precio !== 'number' || precio < 0) errores.push('precio debe ser un numero mayor o igual a 0');
  if (typeof stock_actual !== 'number' || stock_actual < 0) errores.push('stock_actual debe ser un numero mayor o igual a 0');
  if (typeof stock_minimo !== 'number' || stock_minimo < 0) errores.push('stock_minimo debe ser un numero mayor o igual a 0');

  lanzarSiHayErrores(errores);
  next();
}

export function validarMovimiento(req, res, next) {
  const errores = [];
  const { tipo, cantidad } = req.body;

  if (!TIPOS_DE_MOVIMIENTO.includes(tipo)) {
    errores.push(`tipo debe ser uno de: ${TIPOS_DE_MOVIMIENTO.join(', ')}`);
  }
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    errores.push('cantidad debe ser un numero entero mayor a 0');
  }

  lanzarSiHayErrores(errores);
  next();
}
