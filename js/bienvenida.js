"use strict"
import { iniciarInicio } from "./inicio.js";
import { Usuario } from "./Datos.js";

let temporizador;

//Eventos a manejar
function teclasPulsadas(e) {
    if (e.ctrlKey && e.key === 'F10') {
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

function ocultarBienvenida() {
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
    const accesoUsuario = document.querySelector('#acceso-usuario');
    accesoUsuario.addEventListener('blur', validarFormulario);             //Validar cuando se pierde el foco
    accesoUsuario.addEventListener('input', verificaEscrito);             //Ocultar el error si lo escrito cumple la condicion

    accesoUsuario.addEventListener('keydown', (e) => {                    //Manejar el ENTER        
        if (e.key === 'Enter') {
            e.preventDefault();
            document.querySelector('#acceso-usuario').blur();
        }
    });
}

//Formulario

function esValido(nombre) {
    const formato = /^[a-zA-Z][a-zA-Z0-9._]{4,14}$/; // empieza por letra, 5-15 caracteres
    const tieneDigito = /\d/;
    return formato.test(nombre) && tieneDigito.test(nombre);
}

function verificaEscrito(e) {
    if (esValido(e.target.value))
        document.querySelector('#acceso-error').style.display = 'none';
}

function validarFormulario() {
    const entrada = document.querySelector('#acceso-usuario').value;

    if (esValido(entrada)) {
        document.querySelector('#acceso-error').style.display = 'none';
        ocultarBienvenida();
        Usuario.cargarUsuario(entrada.toLowerCase());

        document.querySelector('.fecha').textContent = Usuario.getFecha();
        Usuario.setFecha();
        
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