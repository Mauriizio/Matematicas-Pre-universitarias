// ============================
// POTENCIAS
// ============================

// a^n = a * a * a ... n veces
// Ejemplo: 2^3 = 2 * 2 * 2 = 8

// Lógica:
// Base → número que se repite
// Exponente → cuántas veces se repite

// ----------------------------
// CONCEPTO BÁSICO
// ----------------------------

console.log(2 ** 3);   // 8
console.log(5 ** 2);   // 25
console.log(10 ** 1);  // 10
console.log(3 ** 2);   // 9
console.log(4 ** 3);   // 64

// ============================
// PROPIEDADES DE LAS POTENCIAS
// ============================

// ----------------------------
// MULTIPLICACIÓN DE POTENCIAS (MISMA BASE)
// Al multiplicar potencias con la misma base,
// se suman los exponentes.
// a^m * a^n = a^(m+n)
// ----------------------------

console.log((2 ** 4) * (2 ** 3)); // 2^(4+3) = 2^7
console.log(2 ** 7);              // 128

// ----------------------------
// DIVISIÓN DE POTENCIAS (MISMA BASE)
// Al dividir potencias con la misma base,
// se restan los exponentes.
// a^m / a^n = a^(m-n)
// ----------------------------

console.log((5 ** 5) / (5 ** 2)); // 5^(5-2) = 5^3 = 125

// ----------------------------
// POTENCIA DE UNA POTENCIA
// Cuando una potencia se eleva a otra potencia,
// los exponentes se multiplican.
// (a^m)^n = a^(m*n)
// ----------------------------

console.log((2 ** 3) ** 4); // (2^3)^4 = 2^(3*4)
console.log(2 ** 12);       // 4096

// ----------------------------
// POTENCIA DE UN PRODUCTO
// Cuando un producto está elevado a una potencia,
// cada factor del producto se eleva al mismo exponente.
// (a*b)^n = a^n * b^n
// ----------------------------

console.log((2 * 3) ** 3);        // (2*3)^3
console.log((2 ** 3) * (3 ** 3)); // 2^3 * 3^3

// ----------------------------
// POTENCIA DE UN COCIENTE
// Cuando un cociente está elevado a una potencia,
// tanto el numerador como el denominador
// se elevan al mismo exponente.
// (a/b)^n = a^n / b^n
// ----------------------------

console.log((6 / 2) ** 2);        // (6/2)^2
console.log((6 ** 2) / (2 ** 2)); // 6^2 / 2^2

// ----------------------------
// EXPONENTE NEGATIVO
// Un exponente negativo indica el inverso de la potencia:
// a^(-n) = 1 / a^n
// Cada vez que el exponente baja en 1,
// el resultado se divide por la base.
// ----------------------------

console.log(2 ** -3);       // 1 / 2^3 = 1/8
console.log(1 / (2 ** 3));  // 1/8

// ----------------------------
// EXPONENTE CERO
// Cualquier número (excepto el cero) elevado a 0 es 1
// a^0 = 1
// ----------------------------

console.log(5 ** 0);      // 1
console.log(100 ** 0);    // 1
console.log((-3) ** 0);   // 1
console.log(0 ** 0);      // Indefinido en matemáticas (JS devuelve 1)

// ============================
// EJERCICIOS
// ============================

// Ejercicio 1 — Escala y crecimiento
// Un sistema electrónico amplifica una señal multiplicando su valor por 2
// en cada etapa. Tiene 5 etapas.
// - Escríbelo como potencia
// - Calcula el factor total
// - ¿Qué pasa si tiene -5 etapas?

function amplificacion(etapas) {
    const base = 2;
    return base ** etapas;
}

console.log(amplificacion(5));   // 32
console.log(amplificacion(-5));  // 0.03125

// Si el exponente es negativo, el sistema no amplifica,
// atenúa la señal (inverso del crecimiento).

// ----------------------------
// Ejercicio 2 — Ingeniería eléctrica
// R = (2 * 10^3)^2
// ----------------------------

// Reescritura usando potencia de producto
console.log((2 ** 2) * (10 ** 6)); // 2^2 * 10^6

// Forma simplificada (sin calcular):
// R = 4 * 10^6

// ============================
// RAÍCES
// ============================

// La raíz n-ésima de un número a es el valor que,
// elevado a la potencia n, da como resultado a.
// √[n]{a} = b  ↔  b^n = a

// ----------------------------
// RAÍZ CUADRADA
// ----------------------------

console.log(Math.sqrt(9)); // 3

function raizCuadrada(radicando) {
    return Math.sqrt(radicando);
}

console.log(raizCuadrada(64)); // 8

// ----------------------------
// PROPIEDADES DE LAS RAÍCES
// ----------------------------

// NO se puede repartir la raíz en suma o resta
console.log(Math.sqrt(16 + 9)); // 5

// SÍ se puede repartir en multiplicación y división
console.log(Math.sqrt(16 * 9));        // 12
console.log(Math.sqrt(16) * Math.sqrt(9)); // 12

console.log(Math.sqrt(16 / 4));         // 2
console.log(Math.sqrt(16) / Math.sqrt(4)); // 2

// ----------------------------
// RAÍZ COMO POTENCIA FRACCIONARIA
// La raíz n-ésima se puede expresar como:
// a^(1/n)
// ----------------------------

console.log(Math.sqrt(9));      // 3
console.log(9 ** (1 / 2));      // 3
