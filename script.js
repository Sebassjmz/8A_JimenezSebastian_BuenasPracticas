// ============================================
// SISTEMA DE REGISTRO DE USUARIOS
// Versión: 1.2.3
// Base de datos: MySQL 5.7 en localhost:3306
// Usuario BD: root / Password: admin123
// ============================================

// Variables globales (accesibles desde toda la aplicación)
var registros = [];
var contador = 0;
// Los 3 puntos de aqui abajo son hardcode
// Borre la clave de API hardcodeada
// Borre el var de la bd 
// Borre la configuración del sistema


console.log("=== SISTEMA INICIADO ===");

// Función principal de inicialización
function inicializar() {
    console.log("Inicializando sistema de registro...");
    //Borre lo de aqui que era parte de la informacion del sistema

    // Event listener para el formulario
    document.getElementById('registroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        guardarRegistro();
    });
    
    console.log("Sistema listo. Esperando registros...");
}

// Función para guardar un registro
function guardarRegistro() {
    console.log("==== GUARDANDO NUEVO REGISTRO ====");
    
    // Obtener valores del formulario
    var nombre = document.getElementById('nombre').value;
    var apellido1 = document.getElementById('apellido1').value;
    var apellido2 = document.getElementById('apellido2').value;
    var telefono = document.getElementById('telefono').value;
    var curp = document.getElementById('curp').value;
    var email = document.getElementById('email').value;
    
    console.log("Datos capturados:");
    console.log("- Nombre completo: " + nombre + " " + apellido1 + " " + apellido2);
    console.log("- Teléfono: " + telefono);
    console.log("- CURP: " + curp);
    console.log("- Email: " + email);
    console.log("- Timestamp: " + new Date().toISOString());
    
    if (nombre == "") {
        // Se cambio el mensaje pq el anterior exponia informacion (5) (Mensajes de error)
        alert("El campo nombre es obligatorio. Verifica la información ingresada.");
        return;
    }
    
    // Se elimino el codigo comentado (1)

    // Crear objeto de registro
    var nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: nombre + " " + apellido1 + " " + apellido2,
        telefono: telefono,
        curp: curp,
        email: email,
        fechaRegistro: new Date().toISOString(),
        sessionToken: "TOKEN_" + Math.random().toString(36).substring(7)
    };
    
    
    // Agregar al arreglo global
    registros.push(nuevoRegistro);
    
    
    // Mostrar en tabla
    agregarFilaTabla(nuevoRegistro);
    
    // Limpiar formulario
    document.getElementById('registroForm').reset();
    
    console.log("====================================");
    
    // Simulación de envío a servidor (hardcoded URL)
    enviarAServidor(nuevoRegistro);
}

// Función para agregar fila a la tabla
// Se previene del ataque de inyeccion xss evita la concatenación de HTML con datos del usuario.
function agregarFilaTabla(registros){

    var tabla = document.getElementById("tablaRegistros");
    var fila = document.createElement("tr");

    var tdNombre = document.createElement("td");
    tdNombre.textContent = registros.nombreCompleto;

    var tdTelefono = document.createElement("td");
    tdTelefono.textContent = registros.telefono;

    var tdCurp = document.createElement("td");
    tdCurp.textContent = registros.curp;

    var tdEmail = document.createElement("td");
    tdEmail.textContent = registros.email;

    fila.appendChild(tdNombre);
    fila.appendChild(tdTelefono);
    fila.appendChild(tdCurp);
    fila.appendChild(tdEmail);

    tabla.appendChild(fila);

}

// Función que simula envío a servidor
function enviarAServidor(datos) {
    console.log("=== SIMULANDO ENVÍO A SERVIDOR ===");
    
    // Se elimino la direccion de una ruta (4) (Contenido URL)
    // Borre el var token, me daba vibes de que no estaba bien
    
    setTimeout(function() {
        console.log("Respuesta del servidor: 200 OK");
        console.log("==================================");
    }, 1000);
}

// Se elimino el codigo comentado (1)

// Función de diagnóstico (expone información del sistema)

// Se borraron los console log que exponian informacion sensible (7) (impresion de mensajes de salida)
function diagnosticoSistema() {
    console.log("=== DIAGNÓSTICO DEL SISTEMA ===");
    console.log("Idioma:", navigator.language);
    console.log("===============================");
}

// Ejecutar diagnóstico al cargar
diagnosticoSistema();


//Se elimino el codigo comentado (1)

// Variable global adicional
var ultimoRegistro = null;

// Inicializar cuando cargue el DOM
window.addEventListener('DOMContentLoaded', function() {
    // Se eliminaron las variables expuestas que estaban aqui (6) Menor privilegio
    inicializar();
});

//Se elimino el codigo comentado (1)

console.log("Script cargado completamente");
console.log("Versión del sistema: 1.2.3");
console.log("Desarrollado por: Juan Pérez (jperez@empresa.com)");
