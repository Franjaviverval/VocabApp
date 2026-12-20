"use strict"

export function ocultarPantallas() {
   const pantallas = document.querySelectorAll('.pantalla');

   for (let pantalla of pantallas)
      pantalla.style.display = 'none';
}

function setCookie(cname, cvalue, exdays) {
   const d = new Date(); //fecha actual
   d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000)); //Indicamos que caduque a los exdays
   let expires = "expires=" + d.toUTCString();

   document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/"; //Establecmos la cookie
}

function getCookie(cname) {
   let name = cname + "=";
   let decodedCookie = decodeURIComponent(document.cookie); //Usamos el codeURIComponent para formatear caracteres especiales
   let ca = decodedCookie.split(';');                       //Creamos un array de cookies

   for (let i = 0; i < ca.length; i++) {                    //Recorremos todas las cookies
      let c = ca[i];
      while (c.charAt(0) == ' ') {
         c = c.substring(1);
      }
      if (c.indexOf(name) == 0) {                          //Si encontramos nuestra cookie la devolvemos
         return c.substring(name.length, c.length);
      }
   }

   return "";                                              //Si no la hemos encontrado devolvemos cadena vacia
}

function formatearFecha(fecha){
   const dia = String(fecha.getDate()).padStart(2, '0');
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

   existeUsuario(usuario) {
      return getCookie(usuario) != '';
   }

   crearUsuario(usuario) {
      const nuevoUsuario = {                                //Jugaremos con el formato JSON para leerlo y modificarlo facilmente
         ultimaSesion: "",
         palabras: {}
      }
      setCookie(usuario, JSON.stringify(nuevoUsuario), 90); //Guardaremos nuestro JSON en modo cadena
   }

   addTarjeta(usuario, palabra, traduccion){
      const user = getCookie(usuario);

      if(user == '')
         return false;

     const datosUsuario = JSON.parse(user);                 //Convertimos la cadena con el valor del usuario a JSON
     datosUsuario.palabras[palabra] = traduccion;           //añadimos la nueva palabra
     setCookie(usuario, JSON.stringify(datosUsuario), 90);  //Guardamos de nuevo en la cookie convirtiendo nuestro JSON a String
     return true;
   }

   addFecha(usuario){
      const user = getCookie(usuario);

      if(user == '')
         return;
      const datosUsuario = JSON.parse(user);

      datosUsuario.ultimaSesion = new Date();
      setCookie(usuario, JSON.stringify(datosUsuario), 90);
   }

   getFecha(usuario){
      const user = getCookie(usuario);

      if(user == '')
         return "";

      const datosUsuario = JSON.parse(user);
      //pasamos un Date a formatear para que pueda usar los metodos de getHours getMinutes...
      return formatearFecha(new Date(datosUsuario.ultimaSesion)); //Devolvemos un objeto con la fecha ya formateada.
   }
}