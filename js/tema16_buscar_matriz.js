// Tema 16: Buscar en una Matriz

// Ejemplo 1: Buscar un número específico
let tabla = [[5, 8], [12, 3]];
let buscarNum = 12;
for(let i=0; i < tabla.length; i++){
    for(let j=0; j < tabla[i].length; j++){
        if(tabla[i][j] === buscarNum) console.log("Encontrado en Fila "+i+" Col "+j);
    }
}

// Ejemplo 2: Contar cuántas veces aparece un dato
let letras = [["A", "B"], ["A", "C"]];
let contadorA = 0;
letras.flat().forEach(letra => { if(letra === "A") contadorA++; });
console.log("La letra A aparece: " + contadorA + " veces.");