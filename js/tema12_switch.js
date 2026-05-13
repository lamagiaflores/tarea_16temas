// Tema 12: Estructura Switch

// Ejemplo 1: Días de la semana
let dia = "Sábado";
switch (dia) {
    case "Lunes": console.log("Inicio de semana."); break;
    case "Sábado": 
    case "Domingo": console.log("Es fin de semana."); break;
    default: console.log("Día de estudio.");
}

// Ejemplo 2: Menú de opciones
let opcion = 2;
switch (opcion) {
    case 1: console.log("Seleccionaste: Perfil"); break;
    case 2: console.log("Seleccionaste: Configuración"); break;
    default: console.log("Opción no válida");
}