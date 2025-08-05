// crearemos um proyecto que genere numeros aleatorios tomando los datos de la terminal, pero si no lo paso los datos tendremos por defecto el valor minimo 1 y el valor maximo de 100

const argumentos = process.argv;
const args = argumentos.slice(2); // separa en otro arrays los numeros

console.log(args);

// valores por defencto

let min = 1;
let max = 100;

// verifiacar si los datos de los argumentos son correctos
// cambiar el tipo de dato a namber

if (args.length === 2) {
  // cambiar el tipo de dato a number
  const minParseado = parseInt(args[0]);
  const maxParseado = parseInt(args[1]);
  // preguntar si minParseado es un numero
  if (!isNaN(minParseado) && !isNaN(maxParseado) && minParseado < maxParseado) {
    min = minParseado;
    max = maxParseado;
  } else {
    console.log("valores fuera del rango, se usaran los valores por defecto ");
  }
}
const aleatorio = Math.random() * (max - min) + min;
console.log(
  `El numero aleatorio es: ${aleatorio}. el rango tomado es entre ${min} y ${max}.`
);
