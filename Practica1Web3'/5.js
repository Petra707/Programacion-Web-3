function esPalindromo(palabra) {
    let invertida = palabra.split('').reverse().join('');
    return palabra === invertida;
}
let band = esPalindromo("oruro");
console.log(band); 
band = esPalindromo("hola");
console.log(band); 