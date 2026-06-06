/* function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

let numeroRandom= getRandomInt(3);
arreglo = ["piedra", "papel", "tijera"];

console.log(arreglo[numeroRandom]); */

let opcion, continuar;

do{
    opcion = prompt("ingresa una opcion: piedra, papel o tijera ")
    alert(`ingresaste ${opcion}`)
    continuar = prompt ("deseas continuar?")
} while (continuar === "si");


/* // Expected output: 0, 1 or 2

console.log(getRandomInt(1));
// Expected output: 0

console.log(Math.random()); */