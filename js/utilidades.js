"use strict"

export function ocultarPantallas() {
   const pantallas = document.querySelectorAll('.pantalla');

   for (let pantalla of pantallas)
      pantalla.style.display = 'none';
}

//convierte la cadena devuelta por Date() en un objeto con los atributos fecha y hora en el formato que queremos
export function formatearFecha(fecha) {                        
   const dia = String(fecha.getDate()).padStart(2, '0'); //tam minimo de 2 rellenos con o al inicio
   const mes = String(fecha.getMonth() + 1).padStart(2, '0');
   const año = fecha.getFullYear();

   const horas = String(fecha.getHours()).padStart(2, '0');
   const minutos = String(fecha.getMinutes()).padStart(2, '0');
   const segundos = String(fecha.getSeconds()).padStart(2, '0');

   return {
      fecha: `${dia}/${mes}/${año}`,
      hora: `${horas}:${minutos}:${segundos}`
   };
}

export function esperar(ms) {
   return new Promise(
      (resolve) => setTimeout(resolve, ms)
   );
}
