// Tema: Arrays + sort + comparadores
// Consigna: sortByMany(list, specs) donde specs es un array de reglas { key,
// dir } con dir='asc'|'desc'.
// Ejemplo:
// Ordenar usuarios por lastName asc y age desc.
// Criterios: No mutar el array original (clonar antes).

function sortByMany(list, specs) {
    const listaClonada =[...list];
return listaClonada.sort((a, b) => {
        for (const { key, dir } of specs) {
            if (a[key] < b[key]) return dir === 'asc' ? -1 : 1;
            if (a[key] > b[key]) return dir === 'asc' ? 1 : -1;
        }
        return 0;
    });
}

console.log(sortByMany(
    [
        { primerNombre: 'Ova', segundoNombre: 'david', age: 24 },
        { primerNombre: 'Ana', segundoNombre: 'lopez', age: 30 },
        { primerNombre: 'Ana', segundoNombre: 'gomez', age: 25 },
        { primerNombre: 'Juan', segundoNombre: 'perez', age: 20 },
    ],
    [{ key: 'segundoNombre', dir: 'asc' }, { key: 'age', dir: 'desc' }]
));