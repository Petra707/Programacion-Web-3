import express from 'express';
import {
  getProductos,
  getProductoPorId,
  postProducto,
  putProducto,
  patchStock
} from '../controladores/productoControlador.js';
const router = express.Router();
router.get('/productos', getProductos);
router.get('/productos/:id', getProductoPorId);
router.post('/productos', postProducto);
router.put('/productos/:id', putProducto);
router.patch('/productos/:id/stock', patchStock);

export default router;
