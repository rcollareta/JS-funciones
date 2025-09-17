// callback: Un callback es una funcion que es pasada
// por parametro a otra funcion

// const sumar = (n1, n2) => n1 + n2;
// const multiplicar = (n1, n2) => n1 * n2;
// const restar = (n1, n2) => n1 - n2;
// const calculadora = (a, b, operacion) => {
//   let result;
//   if (operacion == "sumar") {
//     result = sumar(a, b);
//   } else if (operacion == "multiplicar") {
//     result = multiplicar(a, b);
//   } else if ((operacion = "restar")) {
//     result = restar(a, b);
//   } else {
//     result = "no hay operacion";
//   }
//   console.log(result);
// };
// calculadora(2, 3, "restar"); //insertar valores
//callback

// const sumar = (n1, n2) => n1 + n2;
// const multiplicar = (n1, n2) => n1 * n2;
// const restar = (n1, n2) => n1 - n2;
// const dividir = (n1, n2) => {
//   if (n2 == 0) {
//     return "no se puede dividir por 0";
//   } else {
//     return n1 / n2;
//   }
// };
// const calculadora = (a, b, operacion) => {
//   let result;
//   if (operacion) {
//     result = operacion(a, b);
//   } else {
//     result = "no hay operacion";
//   }
//   console.log(result);
// };

// calculadora(6, 3, multiplicar);
// calculadora(5, 3, sumar);
// calculadora(5, 1, restar);
// calculadora(3, 4, dividir);

// const numbers = [1, 2, 3, 4, 5];

// const multiplicar = (n) => n * 2;

// const esPar = (n) => n % 2 == 0;
// const newArr = numbers.filter(esPar);

// console.log(numbers);
// console.log(newArr);

// function sumar(n1, n2) {
//   return function () {
//     return n1 + n2;
//   };

// }
// console.log(sumar(3,4));
//Un closure es una funcion que devuelve otra funcion
//Sirve para pasarle parametros a un callback

const numbers = [1, 6, 3, 7, 4, 8, 9, 12, 5, 11, 10];

// result => []

const menor = (numbers) => numbers < 10;
const newArray = numbers.filter(menor);

const impar = (newArray) => newArray % 2 !== 0;
const newArray2 = newArray.filter(impar);

console.log(newArray);
console.log(newArray2);
