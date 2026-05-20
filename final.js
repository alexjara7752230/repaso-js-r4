function saludar(){
    alert("Hola");
}

function cambiarTexto(){
    document.getElementById("texto").innerHTML = "Texto cambiado";
}

document.getElementById("boton").addEventListener("click", function(){
    document.getElementById("mensaje").innerHTML = "Has hecho click";
});

function numeroRandom(){
    let numero = Math.random();
    document.getElementById("random").innerHTML = numero;
}

function mostrarNombre(){
    let nombre = document.getElementById("nombre").value;

    document.getElementById("resultado").innerHTML =
    "Hola " + nombre;
}