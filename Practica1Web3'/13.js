//Con promesas anidadas
obtenerDatos()
    .then(datos => {
        return procesarDatos(datos)
            .then(resultado => {
                return guardarResultado(resultado)
                    .then(() => console.log("Completado"));
            });
    });
    //Con async/await
    async function procesoCompleto() {
    const datos = await obtenerDatos();
    const resultado = await procesarDatos(datos);
    await guardarResultado(resultado);
    console.log("Completado");
}