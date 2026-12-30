"use strict"

import { Tarjetas } from "./Datos.js";
import { esperar } from "./utilidades.js";
import { iniciarInicio } from "./inicio.js";

const inputPalabra = document.querySelector('#tarjetas-palabra');
const inputTraduccion = document.querySelector('#tarjetas-traduccion');
const inputCategoria = document.querySelector('#tarjetas-categoria');
const inputDificultad = document.querySelector('#tarjetas-dificultad');
const btnGuardar = document.querySelector('#btn-guardar');
const btnAtras = document.querySelector('#btn-atras');
const tarjetasGuardadas = document.querySelector('#tarjetas-guardadas');
const formulario = document.querySelector('#form-tarjetas');

btnGuardar.addEventListener('click', guardarPalabra);
btnAtras.addEventListener('click', redirigirInicio);
inputPalabra.addEventListener('input', validarFormulario);
inputTraduccion.addEventListener('input', validarFormulario);
inputCategoria.addEventListener('change', validarFormulario);

inputDificultad.addEventListener('input', validarFormulario); //Validamos con cada input
inputDificultad.addEventListener('beforeinput', (e) => { //Vigilamos que solo se pueda escribir 1 caracter y que sea del 1 al 5
   const entrada = e.data;
   if (entrada === null)
      return;

   if (isNaN(entrada) || Number(entrada) < 1 || Number(entrada) > 5)  //si tecla rara o no es un numero del 1 al 5
      e.preventDefault();                                                                 //impedimos que haga nada
   else if (e.target.value.length !== 0) { //si ya habia algo en el input, lo machacamos por el nuevo valor
      e.preventDefault();
      e.target.value = entrada;
   }
});

formulario.addEventListener('keydown', (e) => { //Si pulsamos enter estando en el formulario, si se puede se guarda
   if (e.key === 'Enter' && e.target != btnAtras) {  //matizamos que no sea sobre el boton entrar para que ese boton tenga su comportamiento natural
      //Si la tecla es Enter validamos el formulario y si se activa el boton guardar lo clicamos
      e.preventDefault();

      if (!btnGuardar.disabled)
         btnGuardar.click();
      validarFormulario();
   }
});

let guardadosPendientes = 0;

async function cargarListado(retraso = false) {
   if (retraso)
      await esperar(4000); //Espermos 4sg y despues proseguimos ejecutando el resto de la funcion
   Tarjetas.cargarTarjetas();
   document.querySelector('.tarjetas tbody').textContent = ''; //Evita que se cargue multiples veces
   for (let i = 0; i < Tarjetas.getNumeroTarjetas(); i++) {
      const tarjeta = Tarjetas.getTarjeta(i);

      const valores = [
         tarjeta.palabra,
         tarjeta.traduccion,
         tarjeta.tipo,
         tarjeta.dificultad,
         'OK'
      ];
      escribirFila(valores);
   }

   tarjetasGuardadas.textContent = Tarjetas.getNumeroTarjetas();
   document.querySelector('#msg-cargando').style.display = 'none';
}

function escribirFila(valores) {
   const fila = document.createElement('TR');

   for (let valor of valores) {
      const dato = document.createElement('TD');
      dato.textContent = valor;
      fila.append(dato);
   }
   document.querySelector('.tarjetas tbody').append(fila);

   return document.querySelector('.tarjetas tbody').children.length; //devolvemos la ultima fila escrita para tenerlo de referencia
}

async function guardarPalabra() {
   guardadosPendientes++;
   btnAtras.disabled = true;

   const palabra = inputPalabra.value.trim().toLowerCase();
   const estado = Tarjetas.getIndex(palabra);
   const valores = [
      palabra,
      inputTraduccion.value.trim().toLowerCase(),
      inputCategoria.value,
      inputDificultad.value,
      'Guardando...'
   ];
   const fila = escribirFila(valores);

   document.querySelector('#form-tarjetas').reset(); //reseteamos el formulario
   inputPalabra.focus();                            //Seleccionamos este input como indica el ejercicio
   validarFormulario();

   await esperar(4000) //Esperamos los 4sg
   const estadoPalabra = document.querySelector(`.tarjetas tbody tr:nth-child(${fila}) td:nth-child(5)`); //estado de la fila escrita

   if (estado < 0 && Tarjetas.crearTarjeta(palabra, valores[1], valores[2], valores[3])) {
      estadoPalabra.textContent = 'OK'; //Si la palabra no existia y se ha podido guardar correctamente pones OK
      tarjetasGuardadas.textContent = Tarjetas.getNumeroTarjetas();
   }
   else {
      estadoPalabra.textContent = 'ERROR';    //Si la palabra ya existia o no se ha podido guardar, indicamos el error
      estadoPalabra.classList.add('error');   //Error ira con la clase error para que se le aplica el estilo, en este caso el color rojo
   }
   guardadosPendientes--;
   if (guardadosPendientes < 1)
      btnAtras.disabled = false;
}

function validarFormulario() {
   if (
      inputPalabra.value.trim() !== '' &&
      inputTraduccion.value.trim() !== '' &&
      inputCategoria.value !== '' &&
      inputDificultad.value !== ''
   )
      btnGuardar.disabled = false;
   else
      btnGuardar.disabled = true;
}

function mostrarTarjetas() {
   document.querySelector('#pantalla-3').style.display = 'block';
   document.querySelector('#form-tarjetas').reset();
   inputPalabra.focus();
   validarFormulario();

   cargarListado(true);
}

function redirigirInicio() {
   //Dejamos la ventana lista para la siguiente entrada
   document.querySelector('#pantalla-3').style.display = 'none';

   tarjetasGuardadas.textContent = 0;
   document.querySelector('#msg-cargando').style.display = 'block';
   document.querySelector('.tarjetas tbody').textContent = ''; //Limpiamos datos anteriores

   iniciarInicio();
}

export function iniciarTarjetas() {
   mostrarTarjetas();
}