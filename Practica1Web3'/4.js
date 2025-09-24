function encontrarMayorMenor(numeros) {
    let mayor = Math.max(...numeros);
    let menor = Math.min(...numeros);
    
    return {mayor, menor};
}

let obj = encontrarMayorMenor([3,1,5,4,2]);
console.log(obj); 