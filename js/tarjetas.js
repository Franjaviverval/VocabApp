"use strict"

function mostrarTarjetas(){
   document.querySelector('#pantalla-3').style.display = 'block';
}

export function iniciarTarjetas(usuario){
   mostrarTarjetas();
}