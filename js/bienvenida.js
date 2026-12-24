"use strict"
import { iniciarInicio } from "./inicio.js";
import { Usuario } from "./Datos.js";

let temporizador;

//Eventos a manejar
function teclasPulsadas(e) {
    if (e.ctrlKey && e.key === 'F10'){
        e.preventDefault();
        cargarAcceso();
    }
}

//Gestionar Vistas
function mostrarBienvenida() {
    document.querySelector('#pantalla-1').style.display = 'block';
    document.querySelector('#bienvenida').style.display = 'flex';

    document.querySelector('#acceso').style.display = 'none';
}

function mostrarAcceso() {
    //document.querySelector('#pantalla-1').style.display = 'block';
    document.querySelector('#acceso').style.display = 'flex';

    document.querySelector('#bienvenida').style.display = 'none';
    document.querySelector('#acceso-error').style.display = 'none';
}

function ocultarBienvenida(){
    document.querySelector('#pantalla-1').style.display = 'none';
}

//Cargar Secciones
function cargarBienvenida() {
    mostrarBienvenida();
    document.addEventListener('keydown', teclasPulsadas);
    temporizador = setTimeout(cargarAcceso, 5000);
}

function cargarAcceso() {
    clearTimeout(temporizador);
    document.removeEventListener('keydown', teclasPulsadas);

    mostrarAcceso();
    document.querySelector('#acceso-usuario').addEventListener('blur', validarFormulario);
    document.querySelector('#acceso-usuario').addEventListener('keydown', (e) => {
        document.querySelector('#acceso-error').style.display = 'none';
        if (e.key === 'Enter') {
            e.preventDefault();
            document.querySelector('#acceso-usuario').blur();
        }
    });
}

//Formulario
function validarFormulario() {
    const expresion1 = /^[a-zA-Z][a-zA-Z0-9._]{4,14}$/; //Tipo de caracter, incia en letra y longitud
    const expresion2 = /\d/;                           //Que tenga que existir algún dígito

    const entrada = document.querySelector('#acceso-usuario').value;
    if (expresion1.test(entrada) && expresion2.test(entrada)) {
        document.querySelector('#acceso-error').style.display = 'none';
       ocultarBienvenida();
       Usuario.cargarUsuario(entrada.toLowerCase());
       iniciarInicio();
    }
    else {
        document.querySelector('#acceso-error').style.display = 'block';
        document.querySelector('#acceso-usuario').select();
    }
}

//Iniciar esta ventana
export function iniciarBienvenida() {
    cargarBienvenida();
}