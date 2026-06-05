// Importamos el módulo para interactuar con la consola de Windows
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=========================================");
console.log("      REGISTRO DE USUARIOS (TP #2)       ");
console.log("=========================================\n");

// 1. Pedimos el Nombre
readline.question("Ingresá tu nombre: ", (nombre) => {
    
    // 2. Pedimos la Edad
    readline.question("Ingresá tu edad: ", (entradaEdad) => {
        
        // 3. Convertimos la edad de texto a número entero
        let edad = parseInt(entradaEdad);

        console.log("\n-----------------------------------------");
        console.log("          VALIDANDO DATOS...             ");
        console.log("-----------------------------------------");

        // 4. VERIFICACIÓN: Usamos isNaN para chequear si el usuario metió texto en vez de números
        if (isNaN(edad)) {
            console.log("❌ ERROR: La edad ingresada no es un número válido.");
            console.log("Por favor, volvé a ejecutar el programa e ingresá un valor numérico.");
            console.log("=========================================\n");
            readline.close();
            return; // Cortamos la ejecución aquí para que no siga con datos rotos
        }

        // 5. Concatenación de datos para formar un mensaje descriptivo
        console.log(`✅ Registro exitoso para: ${nombre}`);
        console.log(`Edad registrada: ${edad} años.`);
        console.log("-----------------------------------------");

        // 6. Comparación para determinar si es mayor de edad o no
        console.log("          ESTADO DEL USUARIO             ");
        console.log("-----------------------------------------");
        
        if (edad >= 18) {
            console.log(`👉 ${nombre} es MAYOR de edad.`);
        } else {
            console.log(`👉 ${nombre} es MENOR de edad.`);
        }
        
        console.log("=========================================\n");

        // Cerramos la lectura de la consola
        readline.close();
    });
});