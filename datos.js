// Datos curiosos sobre la historia del fútbol.
// Cada vez que se pulsa "Otro dato" se muestra uno al azar.
const datos = [
  "Brasil es la selección con más Mundiales ganados: cinco (1958, 1962, 1970, 1994 y 2002).",
  "El primer Mundial se jugó en Uruguay en 1930 y lo ganó la propia selección uruguaya.",
  "Pelé marcó más de 1.000 goles en su carrera si se cuentan también los partidos amistosos.",
  "Beckenbauer es uno de los pocos que ha ganado el Mundial como jugador y como entrenador.",
  "El gol de Maradona a Inglaterra en 1986 fue elegido \"Gol del Siglo\" en una votación de la FIFA en 2002.",
  "Johan Cruyff jugaba con el número 14, algo poco común en una época en la que los titulares usaban del 1 al 11.",
];

const parrafoDato = document.getElementById("dato");
const botonDato = document.getElementById("btnDato");
let ultimoIndice = -1; // Guardamos el último dato para no repetirlo dos veces seguidas

function mostrarDatoAleatorio() {
  let indice;
  do {
    indice = Math.floor(Math.random() * datos.length);
  } while (indice === ultimoIndice);

  ultimoIndice = indice;
  parrafoDato.textContent = datos[indice];
}

botonDato.addEventListener("click", mostrarDatoAleatorio);
mostrarDatoAleatorio(); // Mostramos un primer dato al cargar la página
