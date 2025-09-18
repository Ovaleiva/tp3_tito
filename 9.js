
function debounce(fn, delay) {
    let timerId; // Variable para almacenar el ID del temporizador
    return function(...args) {
        const context = this; // Preservar el contexto 'this'
        clearTimeout(timerId); // Cancelar el temporizador previo
        timerId = setTimeout(() => {
            fn.apply(context, args); // Ejecutar la función con el contexto y argumentos correctos
        }, delay);
    }};

const debouncedFunction = debounce((msg) => {
    console.log('Función ejecutada con mensaje:', msg);
}, 1000); 

debouncedFunction('Hola');  
debouncedFunction('Mundo'); 
