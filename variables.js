// Probando :D 
// ==== 1. VARIABLES ========

/*
COMENTARIOS EN BLOQUE
TOTI-TOTI
Principios Básicos de JavaScript
Apellidos y Nombres: Castillo Chinchay Jhon Michael
Código: U23247353
*/

// let - variable que puede cambiar
let nombre = "Michael";
let edad = 25;
let matriculado = true;
let matricula = "";
let pension = 525.52;

if (matriculado = true) {
    matricula = "Matriculado";
} else {
    matricula = "No matriculado";
}

console.log("=== Variables ===");
console.log("nombre: "+nombre);
console.log("edad: "+edad);
console.log("matricula: "+ matricula);
console.log("pension: "+pension);

nombre = "Jhon";
edad = "26";
matriculado = false;
matricula = "";
pension = 900.50;

console.log("Despues de cambiar: \n"+
    "Nombre: "+nombre+ "\n"+
    "Edad: "+edad+ "\n"+
    "Matrícula: "+matriculado+ "\n"+
    "Pension: "+pension);

// Variables tipo const (no se puede cambiar)
const MI_DNI = 75133800;
const PI = 3.14159;
const MI_EMAIL = "u23247353@utp.edu.pe"

console.log("PI: ", PI);
console.log("EMAIL: ", MI_EMAIL);
/*
PI = 3.14;
console.log("PI despues de cambiar: ", PI);
*/

// 2. TIPOS DE DATOS
console.log("==== TIPOS DE DATOS ====");
let numero = 42;
let decimal = 2.3;
let texto = "Hola Mundo";
let falso = false;
let nulo = null;
let indefinido;

console.log("Número: ", numero, typeof numero);
console.log("Decimal: ", decimal, typeof decimal);
console.log("Texto: ", texto, typeof texto);
console.log("Falso: ", falso, typeof falso);
console.log("Nulo: ", nulo, typeof nulo);
console.log("Indefinido: ", indefinido, typeof indefinido);

// 3. OPERADORES ARITMETICOS
let a = 10;
let b = 3;
console.log("Suma (+): ", a + b);
console.log("Módulo (%): ", a % b);
console.log("Potencia (**): ", a ** b);
// CLASE MATH
/*
1. Redondeo
2. Valor absoluto
3. Numeros mayores entre un grupo
4. Numeros menores entre un grupo
5. Raiz cuadrada
6. Elevadoa la 3 o 4
7. Numero aleatorio entre 1 - 10
8. Redondear hacia arriba
9. Numero aleatorio con decimales
*/

let as = -20;
let bs = 9.499;
let cs = 100;
let ds = 13;
let es = 4;

console.log("Valor absoluto: ", Math.abs(as));
console.log("Redondeado: ", Math.round(bs));
console.log("Numeros mayores entre un grupo: ", Math.max(2, 3, 5, 7, 10, 15));
console.log("Numero menor entre un grupo: ", Math.min(15, 19, 4, 28, 2, 1, 19, 17));
console.log("Raiz cuadrada: ", Math.sqrt(cs));
console.log("Elevar a la potencia: ", Math.pow(es, 4));
console.log("Numero aleatorio entre 1-10: ", Math.floor(Math.random() * 10));
console.log("Reondear hacia arriba: ", Math.ceil(bs));
console.log("Aleatorio con decimales: ", Math.random()*10);

// 4. OPERADORES DE ASIGNACION
console.log("===== OPERADORES DE ASIGNACION ======");
let x = 5;
console.log("x = ", x);

x += 3;
console.log("x += -> ", x);

x -= 2;
console.log("x -= -> ", x);

x *= 2;
console.log("x *= -> ", x);

x /= 3;
console.log("x /= -> ", x);














