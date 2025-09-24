function separarParesImpares(numeros) {
    let pares = numeros.filter(num => num % 2 === 0);
    let impares = numeros.filter(num => num % 2 !== 0);
    
    return {pares, impares};
}

let obj = separarParesImpares([1,2,3,4,5]);
console.log(obj); 