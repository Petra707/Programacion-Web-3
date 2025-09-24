function ejecutarCallback(callback) {
    setTimeout(() => {
        callback("Ejecutado después de 2 segundos");
    }, 2000);
}
ejecutarCallback((mensaje) => {
    console.log(mensaje);
});