document.getElementById("agregar").addEventListener("click", function () {

  let nombre = document.getElementById("nombre").value.trim();
  let notaValor = document.getElementById("nota").value.trim();

  if (nombre === "" || notaValor === "") {
    mostrarMensaje("⚠️ Debe completar todos los campos antes de agregar.");
    return;
  }

  if (isNaN(notaValor)) {
    mostrarMensaje("⚠️ La nota debe ser un valor numérico.");
    return;
  }

  let nota = parseFloat(notaValor);

  if (nota < 1 || nota > 7) {
    mostrarMensaje("⚠️ La nota debe estar entre 1 y 7.");
    return;
  }

  ocultarMensaje();

  let fila = document.createElement("tr");

  let c1 = document.createElement("td");
  c1.textContent = nombre;

  let c2 = document.createElement("td");
  c2.textContent = nota.toFixed(1);  

  let c3 = document.createElement("td");

  if (nota >= 4) {
    c3.textContent = "Aprobado";
    c3.style.color = "green";
    c3.style.fontWeight = "600";
  } else {
    c3.textContent = "Reprobado";
    c3.style.color = "red";
    c3.style.fontWeight = "600";
  }

  fila.appendChild(c1);
  fila.appendChild(c2);
  fila.appendChild(c3);

  document.getElementById("tabla").appendChild(fila);

  document.getElementById("nota").value = "";
  document.getElementById("nombre").focus();
});

function mostrarMensaje(texto) {
  document.getElementById("mensaje").textContent = texto;
}

function ocultarMensaje() {
  document.getElementById("mensaje").textContent = "";
}
