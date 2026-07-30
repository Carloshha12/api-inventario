import { Router } from 'express';
import * as productosController from '../controllers/productos.controller.js';

const router = Router();

router.get('/', productosController.listarProductos);
router.get('/:id', productosController.obtenerProductoPorId);
router.post('/', productosController.crearProducto);
router.put('/:id', productosController.actualizarProducto);
router.delete('/:id', productosController.eliminarProducto);

export default router;
