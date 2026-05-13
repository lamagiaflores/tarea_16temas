// tema07_for.js
let persona = {
    nombre: "Juan",
    edad:30
};
console.log(persona.nombre);
//ejemplo2*/
let coche = {
    marca: "toyota",
    modelo:"corolla",
    mostrarinfo: function(){
        console.log(this.marca + " " + this.modelo);
    }
};
coche.mostrarinfo();