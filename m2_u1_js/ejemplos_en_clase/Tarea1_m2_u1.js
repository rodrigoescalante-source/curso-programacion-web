function calcularPromedio(nota1, nota2) {
  const promedio = (nota1 + nota2) / 2;
  return promedio;
}

const promedioHistoria = calcularPromedio(7, 8);
console.log("Promedio de Historia: " + promedioHistoria);
