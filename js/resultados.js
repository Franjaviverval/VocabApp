"use strict"

import { Sesion } from "./Datos.js";
import { Tarjetas } from "./Datos.js";
import { iniciarInicio } from "./inicio.js";

const datos = document.querySelector('#resultados__datos');
const aciertos = document.querySelector('#resultado__aciertos');
const total = document.querySelector('#resultado__total');
const porcentaje = document.querySelector('#resultado__porcentaje');
let contadorAciertos;

document.querySelector('#btn-resultado-inicio').addEventListener('click', redirigirInicio);

function crearFila(palabra, respuesta, solucion) {
   const fila = document.createElement('TR');

   const valorPalabra = document.createElement('TD');
   valorPalabra.textContent = palabra;
   fila.append(valorPalabra);

   const valorRespuesta = document.createElement('TD');
   valorRespuesta.textContent = respuesta;
   fila.append(valorRespuesta);

   const valorSolucion = document.createElement('TD');
   valorSolucion.textContent = solucion;
   fila.append(valorSolucion);

   const valorResultado = document.createElement('TD');
   if (respuesta.trim() === '')
      valorResultado.textContent = 'Sin responder';
   else if (respuesta.trim().toLowerCase() === solucion.trim().toLowerCase()) {
      valorResultado.textContent = 'Acierto';
      contadorAciertos++;
   }
   else
      valorResultado.textContent = 'Fallo';
   fila.append(valorResultado);

   return fila;
}

function mostrarInformacion(tarjetas, respuestas) {
   contadorAciertos = 0;
   datos.textContent = '';
   total.textContent = tarjetas.length;

   for (let i = 0; i < tarjetas.length; i++) {
      const palabra = Tarjetas.getTarjeta(tarjetas[i]);
      datos.append(crearFila(palabra.palabra, respuestas[i], palabra.traduccion));
   }
   aciertos.textContent = contadorAciertos;
   porcentaje.textContent = Math.round(100 * contadorAciertos / tarjetas.length);

   Sesion.setTotal(tarjetas.length);
   Sesion.setAciertos(contadorAciertos);
   Sesion.setFecha();
}


function redirigirInicio() {
   document.querySelector('#pantalla-6').style.display = 'none';
   iniciarInicio();
}

export function iniciarResultados(tarjetas, respuestas) {
   document.querySelector('#pantalla-6').style.display = 'block';
   document.querySelector('#btn-resultado-inicio').focus();   //Al entrar si se pulsa Enter volvemos al inicio
   Tarjetas.cargarTarjetas();
   Sesion.cargarSesion();
   mostrarInformacion(tarjetas, respuestas);
}
