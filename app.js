let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento("p", `Acertaste el número en ${intentos} ${intentos === 1 ? "vez" : "veces"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento("p", "El número es menor");
        } else {
            asignarTextoElemento("p", "El número es mayor");
        }
        
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    if(listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento("p", "Ya se sortearon todos los números posibles");
    } else {
        
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}


function condicionesIniciales() {
    asignarTextoElemento("h1", "Juego del número secreto");
    asignarTextoElemento("p", `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;

}

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector("#reiniciar").setAttribute("disabled","true");
    
}

condicionesIniciales();


/*function saludo() {
    console.log("¡Hola,mundo!");
    
}

saludo();

function saludaNombre(nombre) {
    console.log(`¡Hola, ${nombre}!`);

}

saludaNombre ("Daniel");

function numeroPorDos(numero) {
    return numero * 2;
 
}

let resultado = numeroPorDos(7);
console.log(resultado);


function valorPromedio(a, b, c) {
    return (a + b + c) / 3;
}

let promedio = valorPromedio(5,8,7);

console.log(promedio);

function mayor(a, b) {
    return a > b ? a : b;
}
   
let numeroMayor = mayor(15, 38);
console.log(numeroMayor);

function numeroCuadrado (numero) {
     return numero * numero;
 
}

let cuadrado = numeroCuadrado(7);
console.log(cuadrado);

function indiceMasaCorporal(altura, peso) {
    var imc = peso / (altura * altura);
     return imc;
   
}

//DESAFIO:HORA DE  PRACTICAR # 4.LISTAS

//1.Crea una lista vacía llamada "listaGeneríca"
let listaGenerica = [];
//2.Crea una lista de lenguajes de programación llamada "lenguajesDeProgramación" con los siguientes elementos:"JavaScript","C", "C++", "Kotlin" y "Phyton".
let lenguajesDeProgramacion = ["JavaScript", "C", "C++", "Kotlin", "Phyton"];
//3.Agrega a la lista "lenguajesDeProgramacion los siguientes elementos: 'Java', 'Ruby' y 'GoLang'.
lenguajesDeProgramacion.push("Java", "Ruby", "GoLang");
//4.Crea una función que muestre en la consola todos los elementos de la lista "lenguajesDeProgramacion.
function listaLenguajesDeProgramacion() {
    for (let i = 0; i < lenguajesDeProgramacion.length; i++) {
       console.log(lenguajesDeProgramacion[i]); 
    }
}
listaLenguajesDeProgramacion();
//5.Crea una función que muestre en la consola todos los elementos de la lista "lenguajesDeProgramacion en orden inverso.
function mostrarLenguajesInverso() {
  for (let i = lenguajesDeProgramacion.length - 1; i >= 0; i--) {
    console.log(lenguajesDeProgramacion[i]);
  }
}
mostrarLenguajesInverso();
//6.Crea una función que cálcule el promedio de los elementos en una lista de números.
function calcularPromedio(lista) {
    let suma = 0;
    for (let i = 0; i < lista.length; i++) {
        suma += lista[i];
    }
    return suma / lista.length;
}
let numeros = [3,5,8,13,21];
let promediO = calcularPromedio(numeros);
console.log("promedio:" , promediO);
//7.Crea una función que muestre en la consola el número más grande y el número más pequeño en una lista.
function mostrarGrandeYPequeño(lista) {
    let grande = lista[0];
    let pequeño = lista[0];
    for (let i = 1; i < lista.length; i++ ) {
        if (lista[i] > grande) {
              grande = lista[i];
        }
        if(lista[i] < pequeño) {
            pequeño = lista[i];
        }
    }
    console.log("Grande:" , grande);
    console.log("Pequeño:" , pequeño);
}
let listaNumeros = [30, 75, 12, 29, 44];
mostrarGrandeYPequeño(listaNumeros);
//8.Crea una función que devuelva la suma de todos los elementos en una lista.
function sumaElementos(lista) {
     let suma = 0;
     for (let i = 0; i < lista.length; i++) {
        suma += lista[i];
     }
     return suma;     
}
let numerosLista = [15, 6, 21, 27, 48];
let suma = sumaElementos(numerosLista);
console.log('Suma:', suma);
//9.Crea una función que devuelva la posición en la lista donde se encuentra un elemento pasado como parámetro, o -1 si no existe en la lista.
function encontrarIndiceElemento(lista, elemento) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] === elemento) {
      return i; // Retorna el índice del elemento encontrado
    }
  }
  return -1; // Retorna -1 si el elemento no se encuentra en la lista
}
//10.Crea una función que reciba dos listas de números del mismo tamaño y devuelva una nueva lista con la suma de los elementos uno a uno.
function sumarListas(lista1, lista2) {
    return lista1.map((num, index) => num + lista2[index]);
}

const lista1 = [1, 2, 3];
const lista2 = [4, 5, 6];
const resultadO = sumarListas(lista1, lista2);
console.log(resultado); 
//11.Crea una función que reciba una lista de números y devuelva una nueva lista con el cuadrado de cada número.
function cuadradoLista(lista) {
    return lista.map(num => num ** 2);
}

const lista = [2, 3, 4];
const resultadoS = cuadradoLista(lista);
console.log(resultadoS);   
*/