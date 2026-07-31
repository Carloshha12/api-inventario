import { Router } from 'express';
import * as movimientosController from '../controllers/movimientos.controller.js';
import { validarMovimiento } from '../middlewares/validar.js';

// mergeParams permite leer el :id del producto definido en el router padre
const router = Router({ mergeParams: true });

router.get('/', movimientosController.listarMovimientosDeProducto);
router.post('/', validarMovimiento, movimientosController.registrarMovimiento);

export default router;
