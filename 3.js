// Tema: Arrays + Objetos + HOF
// Consigna: groupBy(list, keyOrFn) agrupa una lista por:
// ● string: nombre de propiedad
// ● función: (item) => clave
// Ejemplos:
// groupBy([{t:'a'},{t:'b'},{t:'a'}], 't') → { a:[...], b:[...] }
// groupBy([6,7,8,9], n => n%2?'impar':'par') → { par:[6,8],
// impar:[7,9] }
// Criterios: Retornar objeto plano; no mutar list.

function groupBy(list, keyOrFn) {
    const res = {};
    list.forEach(item => {
        const key = typeof keyOrFn === 'function' ? keyOrFn(item) : item[keyOrFn];
        if (!res[key]) res[key] = [];
        res[key].push(item);
    });
    return res;
}


console.log(groupBy([{ t: 'a' }, { t: 'b' }, { t: 'a' }], 't'));
console.log(groupBy([6, 7, 8, 9], n => n % 2 ? 'impar' : 'par'));   
console.log(groupBy([], 't'));
console.log(groupBy([1, 2, 3, 4], n => n > 2 ? 'mayor' : 'menor'));