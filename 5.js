// deepEqual (objetos/arrays simples)
// Tema: Objetos + Recursividad
// Consigna: deepEqual(a,b) compara primitivos, arrays y objetos planos (sin
// funciones ni fechas).
// Ejemplos:
// deepEqual({x:[1,2]}, {x:[1,2]}) → true
// deepEqual({x:1}, {x:'1'}) → false
// Criterios: Mismo conjunto de claves; manejar null.

function deepEqual(a, b) {
    deepEqual = (a, b) => {
    if (a === b) return true;
    if (a == null || b == null) return false;
    if (typeof a !== 'object' || typeof b !== 'object') return false;

    const aKeys = Object.keys(a);
    const bKeys = Object.keys(b);
    if (aKeys.length !== bKeys.length) return false;

    return aKeys.every(key => b.hasOwnProperty(key) && deepEqual(a[key], b[key]));
    };
    return true;
}

console.log(deepEqual({ x: [1, 2] }, { x: [1, 2] }));
console.log(deepEqual({ x: 1 }, { x: '1' }));
console.log(deepEqual(null, null));
console.log(deepEqual({ a: 1, b: 2 }, { a: 1, b: 2, c: 3 }));
console.log(deepEqual({ a: 1, b: { c: 3 } }, { a: 1, b: { c: 3 } }));
console.log(deepEqual({ a: 1, b: { c: 3 } }, { a: 1, b: { c: 4 } }));
