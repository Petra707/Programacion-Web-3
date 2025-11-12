import * as modelo from '../modelos/categoriaModelo.js';
export const getCategorias = (req, res) => {
  modelo.obtenerCategorias((err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result);
  });
};
export const getCategoriaPorId = (req, res) => {
  const id = req.params.id;
  modelo.obtenerCategoriaConProductos(id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result);
  });
};
export const postCategoria = (req, res) => {
  modelo.crearCategoria(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ insertId: result.insertId });
  });
};

export const putCategoria = (req, res) => {
  modelo.actualizarCategoria(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ mensaje: 'Categoría actualizada' });
  });
};
export const deleteCategoria = (req, res) => {
  modelo.eliminarCategoria(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ mensaje: 'Categoría eliminada' });
  });
};