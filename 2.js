// Tema: Objetos + Funciones puras
// Consigna: Escribí pick(obj, keys) que devuelva un nuevo objeto con solo las
// claves indicadas (ignorar las que no existan).

function pick(obj, keys) {
const clavesIgnoradas = {}; //nuevo objeto
  for (const key of keys) { //para recorrer las claves
    if (key in obj) { //si la clave existe en el objeto original
        clavesIgnoradas[key] = obj[key]; //agregar la clave y su valor al nuevo objeto
    }
    }
    return clavesIgnoradas; //devolver el nuevo objeto
}
console.log(pick({a:1,b:2,c:3}, ['a','c','z']));

