const cuadroTexto = document.getElementById("inputNombre");
const boton       = document.getElementById("btnRegistrar");
const cajaMensaje = document.getElementById("mensajePantalla");
//===============Regla2 Escuchar la accion===================
boton.addEventListener("click",() =>{
let nombre = cuadroTexto.value;
if (nombre ===""){
    cajaMensaje.textContent=("Error pusiste un campo vacio");
} else if(nombre === "Mario"){
    cajaMensaje.textContent=("Bienvenido de nuevo!!Admin Mario");
    
}else{
    cajaMensaje.textContent=("Tecnico " + nombre + " Registrado.");
}
let cargo = prompt("  Cual es tu cargo?..");
if(cargo =! Mario){
    let saludo = "Hola, " + cargo + cargo.toUpperCase()+ "!";
    alert(saludo);
    console.log("El usuario se llama "+cargo );
}

});
