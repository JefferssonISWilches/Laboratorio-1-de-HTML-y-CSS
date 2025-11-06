let contador = 0;

const mostrarContador = document.getElementById("contador");
const botonAumentar = document.getElementById("BotonAumentar");
const botonDisminuir = document.getElementById("BotonDisminuir");

botonAumentar.addEventListener("click", function() {
  contador++;
  actualizarContador();
});

botonDisminuir.addEventListener("click", function() {
  contador--;
  actualizarContador();
});

function actualizarContador() {
  mostrarContador.textContent = contador;

  if (contador >= 10) {
    mostrarContador.style.color = "red";
  } else {
    mostrarContador.style.color = "black";
  }
}

