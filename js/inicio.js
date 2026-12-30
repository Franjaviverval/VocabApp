"use strict"

import { Usuario } from "./Datos.js";
import { Sesion } from "./Datos.js";
import { Tarjetas } from "./Datos.js";
import { iniciarTarjetas } from "./tarjetas.js";
import { iniciarPrepararSesion } from "./preparar-sesion.js";

document.querySelector('#btn-tarjetas').addEventListener('click', redirigirTarjetas);
document.querySelector('#btn-repaso').addEventListener('click', redirigirRepaso);

function mostrarInicio() {
   document.querySelector('#pantalla-2').style.display = 'block';
   Tarjetas.cargarTarjetas();
   if (Tarjetas.getNumeroTarjetas() < 1)
      document.querySelector('#btn-repaso').disabled = true;
   else
      document.querySelector('#btn-repaso').disabled = false;
}

function cargarDatos() {
   document.querySelector('.nombre-usuario').textContent = Usuario.getNombre();

   document.querySelector('.fecha').textContent = Usuario.getFecha();
   Usuario.setFecha();
   Sesion.cargarSesion();
   if (Sesion.getFecha())
      document.querySelector('.resumen').textContent = `Último repaso: ${Sesion.getAciertos()} de ${Sesion.getTotal()} aciertos (${Sesion.getFecha()})`;
   else
      document.querySelector('.resumen').textContent = '';

}

function limpiar() {
   document.querySelector('#pantalla-2').style.display = 'none';
}

function redirigirTarjetas() {
   limpiar();
   iniciarTarjetas();
}

function redirigirRepaso() {
   limpiar();
   iniciarPrepararSesion();
}

export function iniciarInicio() {
   mostrarInicio();
   cargarDatos();
}
