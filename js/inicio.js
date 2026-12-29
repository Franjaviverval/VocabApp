"use strict"

import { Usuario } from "./Datos.js";
import { iniciarTarjetas } from "./tarjetas.js";
import { iniciarPrepararSesion } from "./preparar-sesion.js";

function mostrarInicio(){
   document.querySelector('#pantalla-2').style.display = 'block';
}

function cargarDatos(){
   document.querySelector('.nombre-usuario').textContent = Usuario.getNombre();   
   
   document.querySelector('.fecha').textContent = Usuario.getFecha();
   Usuario.setFecha();
}

function limpiar(){
   document.querySelector('#btn-tarjetas').removeEventListener('click', redirigirTarjetas);
   document.querySelector('#btn-repaso').removeEventListener('click',  redirigirRepaso);
   document.querySelector('#pantalla-2').style.display = 'none';
}

function redirigirTarjetas(){
   limpiar();
   iniciarTarjetas();
}

function redirigirRepaso(){
   limpiar();
   iniciarPrepararSesion();
}

export function iniciarInicio(){
   mostrarInicio();   
   cargarDatos();
   document.querySelector('#btn-tarjetas').addEventListener('click',  redirigirTarjetas);
   document.querySelector('#btn-repaso').addEventListener('click',  redirigirRepaso);
}
