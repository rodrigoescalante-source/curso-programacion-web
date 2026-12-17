
const mensaje = document.getElementById("mensaje");
const contador = document.getElementById("contador");

mensaje.addEventListener("input", function () {
  contador.innerText = mensaje.value.length;
});

