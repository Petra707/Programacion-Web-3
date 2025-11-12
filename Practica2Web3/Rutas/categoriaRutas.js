import express from 'express';
import {
  getCategorias,
  getCategoriaPorId,
  postCategoria,
  putCategoria,
  deleteCategoria
} from '../controladores/categoriaControlador.js';

const router = express.Router();

router.get('/categorias', getCategorias);
router.get('/categorias/:id', getCategoriaPorId);
router.post('/categorias', postCategoria);
router.put('/categorias/:id', putCategoria);
router.delete('/categorias/:id', deleteCategoria);

export default router;
