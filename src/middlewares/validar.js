import { AppError } from '../utils/AppError.js';
export function revisarBody(req, res, next) {
    const errores = [];
    const { sku, precio, stock_actual, stock_minimo } = req.body;
    if (!sku || sku.trim() === '') errores.push('sku es obligatorio');
    if (typeof precio !== 'number' || precio < 0) errores.push('precio debe ser un numero mayor o igual a 0');
    if (typeof stock_actual !== 'number' || stock_actual < 0) errores.push('stock_actual debe ser un numero mayor o igual a 0');
    if (typeof stock_minimo !== 'number' || stock_minimo < 0) errores.push('stock_minimo debe ser un numero mayor o igual a 0');
    // uso el manejo de errores centralizado para enviar un error con status 400 y un mensaje de error si hay errores en el body
    if (errores.length > 0) {
        throw new AppError(errores.join(', '), 400, 'DATOS_INVALIDOS');
    }
    next();

}

