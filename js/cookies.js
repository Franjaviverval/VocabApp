"use strict"

export function setCookie(cname, cvalue, exdays) {
   const d = new Date(); //fecha actual
   d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000)); //Indicamos que caduque a los exdays
   const expires = "expires=" + d.toUTCString();

   document.cookie = `${cname}=${encodeURIComponent(cvalue)};${expires};path=/`; //Establecmos la cookie
}

export function getCookie(cname) {
   const name = `${cname}=`; //Le añadimos el = al cname

   // Separamos las cookies
   for (const cookie of document.cookie.split(';')) {
      const c = cookie.trim();

      if (c.startsWith(name)) { //cname + =
         // Decodificamos nuestra cookie
         return decodeURIComponent(c.substring(name.length));
      }
   }

   return "";                                              //Si no la hemos encontrado devolvemos cadena vacia
}