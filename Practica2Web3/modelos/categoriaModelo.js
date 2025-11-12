import { db } from '../config/db.js';
export const obtenerCategorias = (callback) => {
  db.query('SELECT * FROM categorias', callback);
};
export const obtenerCategoriaConProductos = (id, callback) => {
  db.query('SELECT * FROM categorias WHERE id = ?', [id], (err, categoriaResult) => {
    if (err) return callback(err);
    db.query('SELECT * FROM productos WHERE categoria_id = ?', [id], (err2, productosResult) => {
      if (err2) return callback(err2);
      callback(null, {
        categoria: categoriaResult[0],
        productos: productosResult
      });
    });
  });
};
export const crearCategoria = (data, callback) => {
  db.query('INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)', [data.nombre, data.descripcion], callback);
};

export const actualizarCategoria = (id, data, callback) => {
  db.query('UPDATE categorias SET nombre = ?, descripcion = ? WHERE id = ?', [data.nombre, data.descripcion, id], callback);
};

export const eliminarCategoria = (id, callback) => {
  db.query('DELETE FROM categorias WHERE id = ?', [id], callback);
};
