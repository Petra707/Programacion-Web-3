function promesaOriginal() {
    return new Promise(resolve => resolve("Éxito"));
}
function promesaACallback(callback) {
    promesaOriginal()
        .then(resultado => callback(null, resultado))
        .catch(error => callback(error, null));
}
promesaACallback((error, resultado) => {
    if (error) console.error(error);
    else console.log(resultado);
});