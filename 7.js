function wordFreq(text) {
    const palabras = text.toLowerCase().match(/\b\w+\b/g); // Dividir el texto en palabras, ignorando mayúsculas y minúsculas
    const frecuencia = {}; // Objeto para almacenar la frecuencia de cada palabra
    for (const palabra of palabras) { // Recorrer cada palabra
        frecuencia[palabra] = (frecuencia[palabra] || 0) + 1; // Incrementar el contador de la palabra
    }
    return frecuencia; // Devolver el objeto con las frecuencias
}

console.log(wordFreq("Hola hermano, como estas hermano, sos el mejor hermano"));
console.log(wordFreq("Querido amigo, este es un mensaje para ti amigo, amigo"));
console.log(wordFreq("AHI VIENE LA HINCHADA QUE LOCA QUE ESTA, HAY VIENE LA HINCHADA QUE LOCA QUE ESTA"));
console.log(wordFreq("Vamos vamos millonario, que tenemos que ganar"));