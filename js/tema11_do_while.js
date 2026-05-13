// Tema 11: Ciclo Do While

// Ejemplo 1: Contador simple
let contador = 1;
do {
    console.log("Contador: " + contador);
    contador++;
} while (contador <= 3);

// Ejemplo 2: Simulación de validación (se ejecuta al menos una vez)
let claveCorrecta = 1234;
let intento = 1234; 
do {
    console.log("Validando acceso...");
    // Aquí iría la lógica de pedir datos
} while (intento !== claveCorrecta);
console.log("Acceso concedido.");