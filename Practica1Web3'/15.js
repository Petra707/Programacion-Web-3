function callbackOriginal(dato, callback) {
    setTimeout(() => callback(null, `Procesado: ${dato}`), 1000);
}
function callbackAPromesa(dato) {
    return new Promise((resolve, reject) => {
        callbackOriginal(dato, (error, resultado) => {
            if (error) reject(error);
            else resolve(resultado);
        });
    });
}
callbackAPromesa("dato ejemplo")
    .then(resultado => console.log(resultado))
    .catch(error => console.error(error));