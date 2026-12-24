"use strict"

import { Datos } from "./utilidades.js";
import { iniciarTarjetas } from "./tarjetas.js";

function mostrarInicio(){
   document.querySelector('#pantalla-2').style.display = 'block';
}

function cargarDatos(usuario){
   document.querySelector('.nombre-usuario').textContent = usuario;   

   if(!Datos.existeUsuario(usuario)){
      document.querySelector('.fecha').textContent = 'Es tu primera visita';
      Datos.crearUsuario(usuario);
   }
   else{
      const fecha = Datos.getFecha(usuario);     
      document.querySelector('.fecha').textContent = `Tu última visita fue el ${fecha.fecha} a las ${fecha.hora}`;     
   }

   Datos.addFecha(usuario);
}

function redirigirTarjetas(usuario){
   document.querySelector('#btn-tarjetas').removeEventListener('click', redirigirTarjetas);
   document.querySelector('#pantalla-2').style.display = 'none';
   iniciarTarjetas(usuario);
}

export function iniciarInicio(usuario){
   mostrarInicio();
   cargarDatos(usuario);
   document.querySelector('#btn-tarjetas').addEventListener('click', () =>{ redirigirTarjetas(usuario); });
}
