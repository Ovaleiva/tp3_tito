// Tema: Estructuras de datos (Stack)
// Consigna: isBalanced(s) retorna true si ()[]{} están balanceados y bien
// anidados.
// Ejemplos:
// "([]{})" → true, "(]" → false, "([)]" → false
// Criterios: Usar un stack (array como pila).

function isBalanced(s) {
    const stack = []; // Pila para rastrear los caracteres de apertura
    const pairs = { ')': '(', '}': '{', ']': '[' };
    
    for (const char of s) {
        if (['(', '{', '['].includes(char)) { // Si es un carácter de apertura
            stack.push(char);// Si es un carácter de apertura, lo apila
        } else if ([')', '}', ']'].includes(char)) { // Si es un carácter de cierre
            if (stack.pop() !== pairs[char]) return false; // Verifica coincidencia inmediata
        }
    }
    return stack.length === 0; // Verifica que la pila esté vacía al final
}
console.log(isBalanced("() {} []")); // true
console.log(isBalanced("[(]{)}")); // false
console.log(isBalanced("([)]")); // false