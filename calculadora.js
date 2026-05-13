class Calculadora {
  constructor() {
    this.resultado = 0;
  }

  sumar(a, b) {
    return a + b;
  }

  restar(a, b) {
    return a - b;
  }

  multiplicar(a, b) {
    // TODO: implementar
  }

  dividir(a, b) {
    if (b === 0) {
      console.log("No se puede dividir entre cero");
      return null;
    }

    return a / b;
  }

  porcentaje(numero, porcentaje) {
  }
}

const calc = new Calculadora();

console.log(calc.sumar(5, 3));
console.log(calc.restar(10, 4));