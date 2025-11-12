import * as modelo from '../modelos/productoModelo.js';

export const getProductos = (req, res) => {
  modelo.obtenerProductos((err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result);
  });
};

export const getProductoPorId = (req, res) => {
  modelo.obtenerProductoPorId(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result[0]);
  });
};

export const postProducto = (req, res) => {
  modelo.crearProducto(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ insertId: result.insertId });
  });
};

export const putProducto = (req, res) => {
  modelo.actualizarProducto(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ mensaje: 'Producto actualizado' });
  });
};

export const patchStock = (req, res) => {
  const cantidad = req.body.cantidad;
  modelo.actualizarStock(req.params.id, cantidad, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ mensaje: 'Stock actualizado' });
  });
};
