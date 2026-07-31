import { Router } from 'express';
import * as productosController from '../controllers/productos.controller.js';
import { validarProducto } from '../middlewares/validar.js';
import movimientosRoutes from './movimientos.routes.js';

const router = Router();

// los movimientos cuelgan de un producto: /api/productos/:id/movimientos
router.use('/:id/movimientos', movimientosRoutes);

router.get('/', productosController.listarProductos);
router.get('/:id', productosController.obtenerProductoPorId);
router.post('/', validarProducto, productosController.crearProducto);
router.put('/:id', validarProducto, productosController.actualizarProducto);
router.delete('/:id', productosController.eliminarProducto);

export default router;
