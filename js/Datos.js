"use strict"

import { setCookie } from "./cookies.js";
import { getCookie } from "./cookies.js";
import { formatearFecha } from "./utilidades.js";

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

export class Tarjetas{
   static tarjetas = [];
   static usuarioActual = "";
   static limite = 20;

   static #obtenerDatos(indice) {
      try {
         const datos = getCookie(`${this.usuarioActual}#${indice}`);
         return datos ? JSON.parse(datos) : null;
      }
      catch (error) {
         return null;
      }
   }

   static #guardar() {
      const necesarias = Math.ceil(this.tarjetas.length / this.limite); //Calculamos cuantas cookies necesitamos para guardar nuestras tarjetas

      for (let i = 0; i < necesarias; i++) {
         const inicio = i * this.limite;
         const grupo = this.tarjetas.slice(inicio, inicio + this.limite); //Pillamos las siguientes 30 tarjetas

         setCookie(`${this.usuarioActual}#${i}`, JSON.stringify(grupo), 90);
      }

      /*Eliminamos las sobrantes. Si en algun momento borramos palabras, sobraran cookies
        Si se me ocurre meterme en ese lio ya lo tengo preparado*/
      setCookie(`${this.usuarioActual}#${necesarias}`, "", -90); 
   }

   //Publico
   static cargarTarjetas() {
      this.usuarioActual = Usuario.getNombre();
      this.tarjetas = [];

      let indice = 0;
      let datos;

      //leeremos todas las cookies con el formato usuario#indice 
      while ((datos = this.#obtenerDatos(indice)) !== null) { //mientras obtengamos una cookie añadimos sus palabras a datos
         this.tarjetas.push(...datos);
         indice++;
      }
   }

   static crearTarjeta(palabra, traduccion, tipo, dificultad) {
      const tarjeta = {
         palabra,
         traduccion,
         tipo,
         dificultad,
      };

      if(this.getIndex(palabra) >= 0)
         return false;

      this.tarjetas.push(tarjeta);
      this.#guardar();
      
      return true;
   }

   static getTarjeta(indice) {
      return this.tarjetas[indice] || null;
   }

   static getNumeroTarjetas() {
      return this.tarjetas.length;
   }

   static getIndex(palabra) {
      return this.tarjetas.findIndex(tarjeta => tarjeta.palabra === palabra);
   }
}

