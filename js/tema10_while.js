/*Tema 10: Promesas y Async/Await*/

/*Ejemplo 1 (Promesa):*/
let miPromesa = new Promise(function(resolve, reject) {
    let exito = true;
    if (exito) {
        resolve("Operación exitosa");
    } else {
        reject("Error en la operación");
    }
});

miPromesa.then(function(mensaje) {
    console.log(mensaje);
}).catch(function(mensaje) {
    console.log(mensaje);
});


/*Ejemplo 2 (Async/Await):*/
async function obtenerDatos() {
    let respuesta = await fetch("https://jsonplaceholder.typicode.com/posts");
    let datos = await respuesta.json();
    console.log(datos);
}

// Para que el Ejemplo 2 funcione y se vea en consola, debes llamar a la función:
obtenerDatos();