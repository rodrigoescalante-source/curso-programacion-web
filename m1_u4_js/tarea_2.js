const metros = 10580;

if (metros <= 1000) {
  console.log("Ustede debe ir a pie");
} else if (metros > 1000 && metros <= 10000) {
  console.log("Usted debe ir en bicicleta");
} else if (metros > 10000 && metros <= 30000) {
  console.log("Usted debe ir en colectivo");
} else if (metros > 30000 && metros <= 100000) {
  console.log("Usted debe ir en auto");
} else {
  console.log("Usted debe ir en avión");
}
