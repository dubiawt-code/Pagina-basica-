const numero_1 = document.getElementById("num1");
const numero_2 = document.getElementById("num2");
const resultado = document.getElementById("resultado");
const opciones = document.getElementById("opciones");
const img = document.getElementById("imagenOperacion");

opciones.addEventListener("change", function() {
  const n1 = Number(numero_1.value);
  const n2 = Number(numero_2.value);
  const op = opciones.value;

  if (op === "suma") {
    resultado.textContent = n1 + n2;
    img.src = "suma.png";
  } else if (op === "resta") {
    resultado.textContent = n1 - n2;
    img.src = "resta.png";
  } else if (op === "mult") {
    resultado.textContent = n1 * n2;
    img.src = "mult.png";
  } else if (op === "div") {
    resultado.textContent = n2 !== 0 ? n1 / n2 : "Error";
    img.src = "div.png";
  }
});
