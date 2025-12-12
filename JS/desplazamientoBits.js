const operacionesBits = () => {
  let desplazamiento = "";

  desplazamiento += `125 / 8 = ${125 >> 3} <br>`;
  desplazamiento += `40 / 4 = ${40 << 2} <br>`;
  desplazamiento += `25 / 2 = ${25 >> 1} <br>`;
  desplazamiento += `10 / 16 = ${10 << 4} <br>`;

  document.getElementById("operacionesBits").innerHTML = desplazamiento;

}