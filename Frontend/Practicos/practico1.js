// Importamos el módulo para leer y escribir en la consola de Windows
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=========================================");
console.log("     NUEVO LABORATORIO DE NODE.JS        ");
console.log("=========================================\n");

// 1. Pedimos el primer número
readline.question("Ingresá el primer número: ", (input1) => {
    
    // 2. Pedimos el segundo número
    readline.question("Ingresá el segundo número: ", (input2) => {
        
        // Convertimos las entradas de texto a números (igual que hacías vos)
        const num1 = parseFloat(input1);
        const num2 = parseFloat(input2);
        
        // Definimos el valor de comparación que pide el práctico
        const valorDado = 30;
        const suma = num1 + num2;

        console.log("\n=========================================");
        console.log("       === RESULTADOS TOTALES ===    ");
        console.log("=========================================");
        console.log(`Suma:           ${suma}`);
        console.log(`Resta:          ${num1 - num2}`);
        console.log(`Multiplicación: ${num1 * num2}`);
        console.log(`División:       ${num1 / num2}`);
        console.log(`Módulo (Resto): ${num1 % num2}`);
        console.log("-----------------------------------------");

        console.log("       === VERIFICACIÓN DE LA SUMA ===   ");
        console.log("-----------------------------------------");
        
        // Estructura condicional
        if (suma > valorDado) {
            console.log(`La suma (${suma}) es MAYOR que el valor dado (${valorDado}).`);
        } else if (suma < valorDado) {
            console.log(`La suma (${suma}) es MENOR que el valor dado (${valorDado}).`);
        } else {
            console.log(`La suma (${suma}) es EXACTAMENTE IGUAL al valor dado (${valorDado}).`);
        }
        console.log("=========================================\n");

        // Cerramos la interfaz de lectura para que termine el proceso de Node
        readline.close();
    });
});