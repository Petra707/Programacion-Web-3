import { db } from '../config/db.js';
export const obtenerProductos = (callback) => {
  db.query(
    `SELECT productos.*, categorias.nombre AS categoria 
     FROM productos 
     JOIN categorias ON productos.categoria_id = categorias.id`,
    callback
  );
};

export const obtenerProductoPorId = (id, callback) => {
  db.query(
    `SELECT productos.*, categorias.nombre AS categoria 
     FROM productos 
     JOIN categorias ON productos.categoria_id = categorias.id 
     WHERE productos.id = ?`,
    [id],
    callback
  );
};

export const crearProducto = (data, callback) => {
  db.query(
    'INSERT INTO productos (nombre, precio, stock, categoria_id) VALUES (?, ?, ?, ?)',
    [data.nombre, data.precio, data.stock, data.categoria_id],
    callback
  );
};

export const actualizarProducto = (id, data, callback) => {
  db.query(
    'UPDATE productos SET nombre = ?, precio = ?, stock = ?, categoria_id = ? WHERE id = ?',
    [data.nombre, data.precio, data.stock, data.categoria_id, id],
    callback
  );
};

export const actualizarStock = (id, cantidad, callback) => {
  db.query('UPDATE productos SET stock = stock + ? WHERE id = ?', [cantidad, id], callback);
};
