"use strict"

import { Datos } from "./utilidades.js";

function mostrarInicio(){
   document.querySelector('#pantalla-2').style.display = 'block';
}


function cargarDatos(usuario){
   document.querySelector('.nombre-usuario').textContent = usuario;
   const datos = new Datos();

   if(!datos.existeUsuario(usuario)){
      document.querySelector('.fecha').textContent = 'Es tu primera visita';
      datos.crearUsuario(usuario);
   }
   else{
      const fecha = datos.getFecha(usuario);
      document.querySelector('.fecha-visita').textContent = fecha.fecha;
      document.querySelector('.hora-visita').textContent = fecha.hora;
   }

   datos.addFecha(usuario);
}

function redirigirTarjetas(){
   document.querySelector('#btn-tarjetas').removeEventListener('click', redirigirTarjetas);
    document.querySelector('#pantalla-2').style.display = 'none';
   //TODO redirigir a la ventaja tarjetas
}

export function iniciarInicio(usuario){
   mostrarInicio();
   cargarDatos(usuario);
   document.querySelector('#btn-tarjetas').addEventListener('click', redirigirTarjetas);
}
