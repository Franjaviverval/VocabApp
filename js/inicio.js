"use strict"

import { Usuario } from "./Datos.js";
import { iniciarTarjetas } from "./tarjetas.js";

function mostrarInicio(){
   document.querySelector('#pantalla-2').style.display = 'block';
}

function cargarDatos(){
   document.querySelector('.nombre-usuario').textContent = Usuario.getNombre();   
   
   document.querySelector('.fecha').textContent = Usuario.getFecha();
   Usuario.setFecha();
}

function redirigirTarjetas(){
   document.querySelector('#btn-tarjetas').removeEventListener('click', redirigirTarjetas);
   document.querySelector('#pantalla-2').style.display = 'none';
   iniciarTarjetas();
}

export function iniciarInicio(){
   mostrarInicio();   
   cargarDatos();
   document.querySelector('#btn-tarjetas').addEventListener('click', () =>{ redirigirTarjetas(); });
}
