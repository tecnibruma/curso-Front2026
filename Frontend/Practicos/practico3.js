/*Creación de un catálogo básico con objetos y arrays :
Pasos a seguir:

Desarrollá un programa que te permita mostrar las características 
de un producto almacenado en un objeto.
Qué tenés que hacer:

Creá un objeto llamado producto1 que represente un artículo. Debe tener las siguientes propiedades (claves):

nombre (string)

precio (number)

stock (number)

Mostrá en la consola el nombre y el precio del producto1 de forma separada, accediendo a sus propiedades.

Creá un array llamado catalogo que contenga tres objetos de productos diferentes (podés inventar los datos).

Mostrá el array completo en la consola para ver su estructura.

Accedé y mostrá en la consola el nombre del segundo producto dentro del array catalogo.*/
//Con chascarrillo de Boca Juniors y todo!!
const AMARILLO = "\x1b[33m";
const AZUL = "\x1b[34m";
const RESET = "\x1b[0m";
const producto1 = {
    nombre:"Silla de ruedas",
    precio:70500,
    stock:20
};
const producto2 = {
    nombre:"Baston de mano",
    precio:80000,
    stock:10
}
const producto3 = {
    nombre:"Rodillera",
    precio:20000,
    stock:5
}
//Comprobamos los datos por consola
console.log("------DATOS POR CONSOLA------");
console.log(producto1);
console.log(producto2);
console.log(producto3);
//creo el array con los 3 objetos dentro:
const catalogo = [producto1,producto2,producto3];
//lo mostramos:
console.log("=======Mostramos el catalogo completo======");
console.log(catalogo);
console.log("======Mostramos el segundo arreglo========");
console.log(catalogo[1]);
//Accedo con notacion de puntos:
console.log(catalogo[1].nombre);
console.log("*******AGUANTE!!" + AMARILLO + " BOCA" + RESET  + AZUL + "JUNIORS" + RESET + "*********");