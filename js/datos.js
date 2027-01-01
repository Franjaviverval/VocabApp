"use strict"

import { setCookie } from "./cookies.js";
import { getCookie } from "./cookies.js";
import { formatearFecha } from "./utilidades.js";
import { esperar } from "./utilidades.js";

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
   static cargarUsuario(usuario) {
      this.usuarios = this.#obtenerDatos();

      if (this.usuarios[usuario])
         this.usuarioActual = this.usuarios[usuario];
      else
         this.#crearUsuario(usuario);
   }

   static getNombre() {
      if (!this.usuarioActual) return 'Anónimo';
      return this.usuarioActual.nombre;
   }

   static setFecha() {
      if (!this.usuarioActual) return;

      this.usuarioActual.ultimaSesion = Date.now();            //Le ponemos la fecha actual
      this.#guardar();
   }

   static getFecha() {
      if (!this.usuarioActual || this.usuarioActual.ultimaSesion === '')
         return 'Es tu primera visita'; //Si no existe fecha registrada devolvemos "que es la primera visita"
      else {
         //pasamos un Date a formatear para que pueda usar los metodos de getHours getMinutes...
         const fecha = formatearFecha(new Date(this.usuarioActual.ultimaSesion)); //Devolvemos un objeto con la fecha ya formateada.
         return `Tu última visita fue el ${fecha.fecha} a las ${fecha.hora}`
      }
   }
}

export class Tarjetas {
   static tarjetas = [];
   static usuarioActual = "";
   static limite = 12;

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
         const grupo = this.tarjetas.slice(inicio, inicio + this.limite); //Pillamos las siguientes "limite" tarjetas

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

      if (this.getIndex(palabra) >= 0)
         return false;

      this.tarjetas.push(tarjeta);
      this.#guardar();

      return true;
   }

   static getTarjeta(indice) {
      return this.tarjetas[indice] ?? null;
   }

   static getNumeroTarjetas() {
      return this.tarjetas.length;
   }

   static getIndex(palabra) {
      return this.tarjetas.findIndex(tarjeta => tarjeta.palabra === palabra);
   }
}

export class Repaso {
   static usuarioActual = "";
   static limite = 100;

   static #obtenerDatos(indice) {
      try {
         const datos = getCookie(`${this.usuarioActual}#re#${indice}`);
         return datos ? JSON.parse(datos) : null;
      }
      catch (error) {
         return null;
      }
   }

   //Publico
   static async guardar(tarjetas) {
      const necesarias = Math.ceil(tarjetas.length / this.limite); //Calculamos cuantas cookies necesitamos para guardar nuestras tarjetas
      await esperar(1); // Al menos tendra algo de asincronia como pide el ejercicio

      for (let i = 0; i < necesarias; i++) {
         const inicio = i * this.limite;
         const grupo = tarjetas.slice(inicio, inicio + this.limite); //Pillamos las siguientes "limite" tarjetas

         setCookie(`${this.usuarioActual}#re#${i}`, JSON.stringify(grupo), 90);
      }
      setCookie(`${this.usuarioActual}#re#${necesarias}`, "", -90); //Borrar las cookies sobrantes
   }

   static cargarTarjetas() {
      this.usuarioActual = Usuario.getNombre();
      const tarjetas = [];

      let indice = 0;
      let datos;

      //leeremos todas las cookies con el formato usuario#re#indice 
      while ((datos = this.#obtenerDatos(indice)) !== null) { //mientras obtengamos una cookie añadimos sus palabras a datos
         tarjetas.push(...datos);
         indice++;
      }

      return tarjetas;
   }
}

export class Sesion {
   static sesion = null;
   static usuarioActual = "";

   static #obtenerDatos() {
      try {
         const datos = getCookie(`${this.usuarioActual}#sesion`);
         return datos ? JSON.parse(datos) : null;
      }
      catch (error) {
         return null;
      }
   }

   static #guardar() {
      if (!this.sesion) return;

      setCookie(`${this.usuarioActual}#sesion`, JSON.stringify(this.sesion), 90);
   }

   static #crearSesion() {
      this.sesion = {
         tiempo: '',
         aciertos: '',
         total: '',
         fecha: '',
      };
      this.#guardar();
   }

   // Público

   static cargarSesion() {
      this.usuarioActual = Usuario.getNombre();
      this.sesion = this.#obtenerDatos();
      if (this.sesion == null)
         this.#crearSesion();
   }

   static getFecha() {
      if (!this.sesion || !this.sesion.fecha) return '';
      return formatearFecha(new Date(this.sesion.fecha)).fecha;
   }

   static getAciertos() {
      if (!this.sesion) return "";
      return this.sesion.aciertos;
   }

   static getTotal() {
      if (!this.sesion) return "";
      return this.sesion.total;
   }

   static getTiempo() {
      if (!this.sesion) return "";
      return this.sesion.tiempo;
   }

   static setFecha() {
      if (!this.sesion) return "";
      this.sesion.fecha = Date.now();
      this.#guardar();
   }

   static setAciertos(aciertos) {
      if (!this.sesion) return "";
      this.sesion.aciertos = aciertos;
      this.#guardar();
   }

   static setTotal(total) {
      if (!this.sesion) return "";
      this.sesion.total = total;
      this.#guardar();
   }

   static setTiempo(tiempo) {
      if (!this.sesion) return "";
      this.sesion.tiempo = tiempo;
      this.#guardar();
   }
}
