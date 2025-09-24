function obtenerUsuario(id) {
    return new Promise(resolve => resolve({id, nombre: "Juan"}));
}
function obtenerPosts(usuarioId) {
    return new Promise(resolve => resolve([{id: 1, titulo: "Post 1"}]));
}
obtenerUsuario(1)
    .then(usuario => obtenerPosts(usuario.id))
    .then(posts => console.log(posts))
    .catch(error => console.error(error));