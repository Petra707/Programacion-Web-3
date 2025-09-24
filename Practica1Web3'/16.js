function obtenerDatos() {
    return fetch('/api/datos')
        .then(response => response.json())
        .then(datos => procesarDatos(datos))
        .then(resultado => console.log(resultado))
        .catch(error => console.error(error));
}
async function obtenerDatos() {
    try {
        const response = await fetch('/api/datos');
        const datos = await response.json();
        const resultado = await procesarDatos(datos);
        console.log(resultado);
    } catch (error) {
        console.error(error);
    }
}