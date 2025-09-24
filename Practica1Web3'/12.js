function procesoCompleto(callback) {
    paso1((error, resultado1) => {
        if (error) return callback(error);
        paso2(resultado1, (error, resultado2) => {
            if (error) return callback(error);
            paso3(resultado2, (error, resultado3) => {
                callback(error, resultado3);
            });
        });
    });
}//Con Async abajo
/*async function procesoCompleto() {
    try {
        const resultado1 = await paso1();
        const resultado2 = await paso2(resultado1);
        const resultado3 = await paso3(resultado2);
        return resultado3;
    } catch (error) {
        console.error(error);
    }
}*/