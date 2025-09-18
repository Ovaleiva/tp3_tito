// Tema: Arrays + Set + Funciones
// Consigna: Implementá sumUnique(nums) que reciba un array y devuelva la suma
// de los números únicos (ignora duplicados, ignora no-numéricos).

function sumUnique(nums) {
    const uniqueNums = new Set();
    const soloNumeros = [...nums].filter(num => typeof num === 'number');
    return soloNumeros.reduce((acc, num) => acc + num, 0);
}

console.log(sumUnique([1, 2, 3, 2, 4, 5, 1]));
console.log(sumUnique([1, '2', 3, null, 4, 5, 1, 3, 'hello', 4]));
console.log(sumUnique(['a', 'b', 'c', 1, 2, 3, 1, 2, 3]));
console.log(sumUnique([]));