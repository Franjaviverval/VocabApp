"use strict"

import { esperar } from "./utilidades.js";
import { Tarjetas } from "./Datos.js";
import { Repaso } from "./Datos.js";
import { Sesion } from "./Datos.js";
import { iniciarInicio } from "./inicio.js";

let palabras;

function agregarPalabra(tipo, indice) {
   palabras[tipo].push(indice);
}

function seleccionar(tipo) {
   if (tipo === 'Todas') {
      return [
         ...palabras.Sustantivo,
         ...palabras.Verbo,
         ...palabras.Adjetivo,
         ...palabras.Expresion
      ];
   }

   return palabras[tipo] ?? [];
}

function crearTarjetas() {
   Tarjetas.cargarTarjetas();
   palabras = {
      Sustantivo: [],
      Verbo: [],
      Adjetivo: [],
      Expresion: [],
      Escogido: []
   }


   palabras.Escogido = Repaso.cargarTarjetas();

   for (let i = 0; i < Tarjetas.getNumeroTarjetas(); i++) {
      if (!palabras.Escogido.includes(i))
         agregarPalabra(Tarjetas.getTarjeta(i).tipo, i);
   }
}

function ordenar(indices) {
   indices.sort((a, b) => Tarjetas.getTarjeta(a).palabra.localeCompare(Tarjetas.getTarjeta(b).palabra, 'es'));
   return indices;
}

function mostrarTarjetas() {
   const lista = document.querySelector('#repaso-disponibles__lista');
   const indices = ordenar(seleccionar(document.querySelector('#repaso-selector').value));

   const fragmento = document.createDocumentFragment();

   for (const indice of indices) {
      const tarjeta = Tarjetas.getTarjeta(indice);
      const elemento = document.createElement('LI');

      elemento.textContent = tarjeta.palabra;
      elemento.className = 'tarjetas__elemento pantalla__texto';
      elemento.setAttribute('draggable', true);

      elemento.addEventListener('dragstart', (e) => {
         e.dataTransfer.setData("text/plain", indice);
      });

      fragmento.append(elemento);
   }

   lista.replaceChildren(fragmento);
}

function mostrarEscogidos() {
   const lista = document.querySelector('#repaso-escogidas__lista');
   const indices = seleccionar('Escogido');
   const fragmento = document.createDocumentFragment();

   for (let i = 0; i < indices.length; i++) {
      const tarjeta = Tarjetas.getTarjeta(indices[i]);
      const elemento = document.createElement('LI');
      elemento.textContent = `${i + 1}. ${tarjeta.palabra}`;
      elemento.className = 'tarjetas__elemento pantalla__texto';
      elemento.setAttribute('draggable', true);

      elemento.addEventListener('dragstart', (e) => {
         e.dataTransfer.setData('text/plain', indices[i]);
      });

      elemento.addEventListener('dragover', permitirDrop);
      elemento.addEventListener('drop', (e) => {
         e.preventDefault();
         e.stopPropagation()

         const origen = Number(e.dataTransfer.getData('text/plain'));
         const destino = indices[i];

         if (origen !== destino)//Evitar problemas si se suelta sobre si misma.
            mover(origen, 'Escogido', destino);
      });
      elemento.addEventListener('dragenter', () => elemento.classList.add('tarjetas__elemento--seleccionado'));
      elemento.addEventListener('dragleave', () => elemento.classList.remove('tarjetas__elemento--seleccionado'));

      fragmento.append(elemento);
   }

   lista.replaceChildren(fragmento);
   verificarRepaso();
}

function eliminarPalabra(indice) {
   const tipo = palabras.Escogido.indexOf(indice) > -1 ? 'Escogido' : Tarjetas.getTarjeta(indice).tipo;
   const posicion = palabras[tipo].indexOf(indice);

   palabras[tipo].splice(posicion, 1);
}

async function mover(indice, tipo, destino = -1) {
   eliminarPalabra(indice);
   if (destino < 0)
      palabras[tipo].push(indice); //si no se especifica lo ponemos al final
   else
      palabras[tipo].splice(palabras[tipo].indexOf(destino), 0, indice);

   mostrarTarjetas();
   mostrarEscogidos();
   await Repaso.guardar(palabras.Escogido);
}

function agregarAEscogido(e) {
   e.preventDefault();
   const origen = Number(e.dataTransfer.getData('text/plain'));
   mover(origen, 'Escogido', -1);
}

function agregarADisponible(e) {
   e.preventDefault();
   const origen = Number(e.dataTransfer.getData('text/plain'));
   mover(origen, Tarjetas.getTarjeta(origen).tipo, -1);
}

function permitirDrop(e) {
   e.preventDefault();
}

async function mostrarPreparacion() {
   document.querySelector('#pantalla-4').style.display = 'block';
   document.querySelector('.repaso-cargando').style.display = 'block';
   document.querySelector('#form-repaso').style.display = 'none';
   await esperar(4000);
   document.querySelector('.repaso-cargando').style.display = 'none';
   document.querySelector('#form-repaso').style.display = 'flex';
   mostrarTarjetas();
   mostrarEscogidos();

   document.querySelector('#repaso-selector').addEventListener('change', mostrarTarjetas); // Cambien las palabras mostradas segun el tipo seleccionado
   document.querySelector('#repaso-escogidas').addEventListener('dragover', permitirDrop);
   document.querySelector('#repaso-escogidas').addEventListener('drop', agregarAEscogido);
   document.querySelector('#repaso-disponibles').addEventListener('dragover', permitirDrop);
   document.querySelector('#repaso-disponibles').addEventListener('drop', agregarADisponible);

   document.querySelector('#btn-volver').addEventListener('click', redirigirInicio);
   document.querySelector('#btn-subir-tiempo').addEventListener('click', incrementarTiempo);
   document.querySelector('#btn-bajar-tiempo').addEventListener('click', decrementarTiempo);
   document.querySelector('#btn-repasar').addEventListener('click', redirigirRepasar);
}

function limpiar() {
   document.querySelector('#pantalla-4').style.display = 'none';
   document.querySelector('#repaso-selector').removeEventListener('change', mostrarTarjetas);
   document.querySelector('#repaso-escogidas').removeEventListener('dragover', permitirDrop);
   document.querySelector('#repaso-escogidas').removeEventListener('drop', agregarAEscogido);
   document.querySelector('#repaso-disponibles').removeEventListener('dragover', permitirDrop);
   document.querySelector('#repaso-disponibles').removeEventListener('drop', agregarADisponible);

   document.querySelector('#btn-volver').removeEventListener('click', redirigirInicio);
   document.querySelector('#btn-subir-tiempo').removeEventListener('click', incrementarTiempo);
   document.querySelector('#btn-bajar-tiempo').removeEventListener('click', decrementarTiempo);
   document.querySelector('#btn-repasar').removeEventListener('click', redirigirRepasar);
}

function redirigirInicio() {
   limpiar();
   iniciarInicio();
}

function verificarRepaso() {
   document.querySelector('#btn-repasar').disabled = palabras.Escogido.length === 0;
}

const incrementarTiempo = () => {
   const segundos = document.querySelector('#repaso-segundos');
   const tiempoActual = Number(segundos.value);

   if (tiempoActual < 60) {
      segundos.value = tiempoActual + 5;
      Sesion.setTiempo(Number(segundos.value));
   }
}

const decrementarTiempo = () => {
   const segundos = document.querySelector('#repaso-segundos');
   const tiempoActual = Number(segundos.value);

   if (tiempoActual > 5) {
      segundos.value = tiempoActual - 5;
      Sesion.setTiempo(Number(segundos.value));
   }
}

function redirigirRepasar() {
   //TODO Ir a repasar
}

export async function iniciarPrepararSesion() {
   document.querySelector('#repaso-escogidas__lista').textContent = '';
   document.querySelector('#repaso-disponibles__lista').textContent = '';

   Sesion.cargarSesion();
   crearTarjetas();
   await mostrarPreparacion();
}