"use strict"

import { Repaso } from "./Datos.js";
import { Tarjetas } from "./Datos.js";
import { Sesion } from "./Datos.js";
import { iniciarResultados } from "./resultados.js";

const marcadorIndice = document.querySelector('#test__indice');
const respuesta = document.querySelector('#test-traduccion');
const marcadorTiempo = document.querySelector('#test__tiempo');

let tarjetas;
let respuestas;
let actual;
let tiempo;
let contador;

document.querySelector('#btn-siguiente').addEventListener('click', siguienteTarjeta);
document.querySelector('#btn-finalizar').addEventListener('click', finalizar);
respuesta.form.addEventListener('submit', (e) => {
   e.preventDefault();   // evita que se recargue la página
   siguienteTarjeta();   // Enter = Siguiente
});

function finalizar() {
   const confirmacion = window.confirm('¿Está seguro de finalizar el repaso?');
   if (confirmacion)
      redirigirFinal();
}

function marcarTiempo() {
   marcadorTiempo.textContent = String(Math.floor(contador / 60)).padStart(2, '0') + ':' + String(Math.floor(contador % 60)).padStart(2, '0');
}

function descontar() {
   contador--;
   marcarTiempo();
   if (contador <= 0)
      siguienteTarjeta();
}

function siguienteTarjeta() {
   clearInterval(tiempo);
   respuestas[actual++] = respuesta.value.trim().toLowerCase();
   if (actual < tarjetas.length)
      mostrarTarjeta();
   else
      redirigirFinal();
}

function mostrarTarjeta() {
   marcadorIndice.textContent = actual + 1;
   contador = Number(Sesion.getTiempo());
   marcarTiempo();
   const tarjeta = Tarjetas.getTarjeta(tarjetas[actual]);

   document.querySelector('#test-palabra').textContent = tarjeta.palabra;
   document.querySelector('#test-tipo').textContent = tarjeta.tipo;

   respuesta.value = '';
   respuesta.select();

   tiempo = setInterval(descontar, 1000);
}

function mostrarRepaso() {
   document.querySelector('#pantalla-5').style.display = 'block';
   tarjetas = Repaso.cargarTarjetas();
   respuestas = new Array(tarjetas.length);
   actual = 0;

   document.querySelector('#test__total').textContent = tarjetas.length;
   mostrarTarjeta();
}

function redirigirFinal() {
   clearInterval(tiempo);
   respuestas.fill('', actual);
   document.querySelector('#pantalla-5').style.display = 'none';
   iniciarResultados(tarjetas, respuestas);
}

export function iniciarRepaso() {
   Tarjetas.cargarTarjetas();
   Sesion.cargarSesion();

   mostrarRepaso();
}