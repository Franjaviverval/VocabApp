"use strict"

import { setCookie } from "./cookies.js";
import { getCookie } from "./cookies.js";
import {formatearFecha} from "./utilidades.js";

export class Usuario {
   //Privado
   static usuarioActual = null;
   static usuarios = {};

   static #obtenerDatos() {
      try {
         const datos = getCookie("usuarios");
         return datos ? JSON.parse(datos) : {};           //Si hay datos los devolvemos convertidos en JSON, si no {}
      }
      catch (error) {
         return {};                                       //Si fallara algo en la obtencion tambien devolvemos {}
      }
   }

   static #crearUsuario(usuario) {
      this.usuarioActual = {                                //Trabajaremos con el formato JSON para leerlo y modificarlo facilmente
         nombre: usuario,
         ultimaSesion: "",
      };

      this.usuarios[usuario] = this.usuarioActual;
      this.#guardar();
   }

   static #guardar() {
      if (!this.usuarioActual) return; //Por si le dieramos a guardar sin tener un usuario cargado

      setCookie("usuarios", JSON.stringify(this.usuarios), 90);        //Convertimos nuestro JSON a string para guardarlo en la cookie
   }

   //publico
   static cargarUsuario(usuario){
      this.usuarios = this.#obtenerDatos();

      if (this.usuarios[usuario])
         this.usuarioActual = this.usuarios[usuario];
      else
         this.#crearUsuario(usuario);   
   }   

   static getNombre(){
      if (!this.usuarioActual) return 'Anónimo';
      return this.usuarioActual.nombre; 
   }   
   
   static setFecha() {    
      if (!this.usuarioActual) return;
      
      this.usuarioActual.ultimaSesion = Date.now();            //Le ponemos la fecha actual
      this.#guardar();
   }

   static getFecha() {        
      if(!this.usuarioActual || this.usuarioActual.ultimaSesion === '')      
         return 'Es tu primera visita'; //Si no existe fecha registrada devolvemos "que es la primera visita"
      else{
          //pasamos un Date a formatear para que pueda usar los metodos de getHours getMinutes...
         const fecha = formatearFecha(new Date(this.usuarioActual.ultimaSesion)); //Devolvemos un objeto con la fecha ya formateada.
         return `Tu última visita fue el ${fecha.fecha} a las ${fecha.hora}`
      }      
   }
}
