"use strict"
import { setCookie } from "./cookies.js";
import { getCookie } from "./cookies.js";


export function ocultarPantallas() {
   const pantallas = document.querySelectorAll('.pantalla');

   for (let pantalla of pantallas)
      pantalla.style.display = 'none';
}

//convierte la cadena devuelta por Date() en un objeto con los atributos fecha y hora en el formato que queremos
function formatearFecha(fecha) {                        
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

export class Datos {
   static existeUsuario(usuario) {
      return getCookie(usuario) != '';
   }

   static guardarDatos(usuario, datos) {
      setCookie(usuario, JSON.stringify(datos), 90);        //Convertimos nuestro JSON a string para guardarlo en la cookie
   }

   static obtenerDatos(usuario) {
      try {
         const datos = getCookie(usuario);
         return datos ? JSON.parse(datos) : null;           //Si hay datos los devolvemos convertidos en JSON, si no null
      }
      catch (error) {
         return null;                                       //Si fallara algo en la obtencion tambien devolvemos null
      }
   }

   static crearUsuario(usuario) {
      const nuevoUsuario = {                                //Trabajaremos con el formato JSON para leerlo y modificarlo facilmente
         ultimaSesion: "",
         palabras: {}
      };

      this.guardarDatos(usuario, nuevoUsuario);
   }

   static addTarjeta(usuario, palabra, traduccion) {
     const datosUsuario = this.obtenerDatos(usuario);
      if (!datosUsuario) return false;

      datosUsuario.palabras[palabra] = traduccion;        //Incluimos la nueva palabra con su traduccion, o la modificamos si ya existia
      this.guardarDatos(usuario, datosUsuario);

      return true;
   }

   static addFecha(usuario) {
      const datosUsuario = this.obtenerDatos(usuario);
      if (!datosUsuario) return "";

      datosUsuario.ultimaSesion = new Date();            //Le ponemos la fecha actual
      this.guardarDatos(usuario, datosUsuario);
   }

   static getFecha(usuario) {
      const datosUsuario = this.obtenerDatos(usuario);
      if (!datosUsuario) return "";
      
      //pasamos un Date a formatear para que pueda usar los metodos de getHours getMinutes...
      return formatearFecha(new Date(datosUsuario.ultimaSesion)); //Devolvemos un objeto con la fecha ya formateada.
   }
}