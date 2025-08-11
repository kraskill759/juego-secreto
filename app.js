let numeroSecreto = 0;
console.log(numeroSecreto);
let intento = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('numeroUsuario').value);
    console.log(typeof (numeroDeUsuario));
    console.log(numeroSecreto);
    console.log(typeof (numeroSecreto));
    console.log(numeroDeUsuario === numeroSecreto);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `¡Acertaste el numero en ${intento} ${intento === 1 ? 'vez' : 'veces'}!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroDeUsuario < numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es mayor');
        } else {
            asignarTextoElemento('p', 'El número secreto es menor');
        }
        intento++;
        limpiarCaja();
    }
    return;
}
function generarNumeroSecreto() {
    let numeroGenerado =Math.floor(Math.random() * numeroMaximo) + 1;
    //si el numero generado ya esta en la lista, generar otro
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p', 'Ya se sorteo todos los numeros posibles');
    } else{
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();

        } else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}
//function limpiarcaja(){
//let valorCaja = document.querySelector('#valorUsuario');     esta es una manera de limpiar la caja de texto
//  valorCaja.value = '';
//}
function limpiarCaja() {
    let valorCaja = document.querySelector('#valorUsuario').value = '';
    return;
}
function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `Indica un número secreto entre 1 y ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intento = 1;
}
function reiniciarJuego() {
    //limpiarCaja();
    limpiarCaja();
    //Indicar mensaje de intervalo de numeros
    condicionesIniciales();
    //Generar el numero aleatorio
    
    //Desactivat el boton de nuevo juego
    document.querySelector("#reiniciar").setAttribute('disabled', 'true');
    //inicializar el numero de intentos



}

condicionesIniciales();
