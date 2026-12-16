const numeros = [16, 882, 43, 4, 500];

let mayor = numeros[0];

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] > mayor) {
    mayor = numeros[i];
  }
}

console.log("El número mayor es:", mayor);
