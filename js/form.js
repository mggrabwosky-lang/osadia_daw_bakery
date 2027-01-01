// ========================== VARIABLES DE LOS ELEMENTOS DEL HTML ==========================================
const formulario = document.getElementById("formulario-pedido");
const nombre = document.getElementById("nombre");
const tipoEncargo = document.getElementById("tipo-encargo");

const opcionesTarta = document.getElementById("opciones-tarta");
const opcionesCookies = document.getElementById("opciones-cookies");
const bizcocho = document.getElementById("bizcocho");
const relleno = document.getElementById("relleno");
const personas = document.getElementById("personas");
const toppings = document.getElementById("toppings");
const pack = document.getElementById("pack");

const resultado = document.getElementById("resultado-pedido");
const mensajePedido = document.getElementById("mensaje-pedido");

const botonPreparar = document.getElementById("preparar-pedido");
const botonCerrar = document.getElementById("cerrar-resultado");

// ======================================================== FUNCIONES DEL FORMULARIO ==================================

// Aquí muestro las opciones que corresponden al encargo
const mostrarOpciones = () => {
  // primero oculto las dos y después enseño solo la que toca
  opcionesTarta.classList.add("formulario__opciones--ocultas");
  opcionesCookies.classList.add("formulario__opciones--ocultas");

  if (tipoEncargo.value === "Tarta personalizada") {
    opcionesTarta.classList.remove("formulario__opciones--ocultas");
  } else if (tipoEncargo.value === "Cookies") {
    opcionesCookies.classList.remove("formulario__opciones--ocultas");
  }
};

// Cada vez que se pulsa una casilla de alérgenos le pongo o le quito la clase "marcada"
const marcarAlergeno = (event) => {
  if (event.target.nodeName === "INPUT") {
    if (event.target.classList.contains("formulario__casilla") === true) {
      if (event.target.classList.contains("marcada") === false) {
        event.target.classList.add("marcada");
      } else {
        event.target.classList.remove("marcada");
      }
    }
  }
};

// Aquí recojo los alérgenos marcados
const crearTextoAlergenos = () => {
  const entradas = formulario.getElementsByTagName("INPUT");
  let textoAlergenos = "";

  for (let i = 0; i < entradas.length; i++) {
    if (entradas[i].classList.contains("marcada") === true) {
      if (textoAlergenos === "") {
        textoAlergenos = entradas[i].value;
      } else {
        textoAlergenos = textoAlergenos + ", " + entradas[i].value;
      }
    }
  }

  if (textoAlergenos === "") {
    textoAlergenos = "ninguno indicado";
  }

  return textoAlergenos;
};

// Aquí preparo el mensaje completo, si falta algún dato devuelvo un aviso
const crearMensaje = () => {
  if (nombre.value === "" || tipoEncargo.value === "") {
    return "Escribe tu nombre y elige el tipo de encargo.";
  }

  let mensaje = "Hola Marga, mi nombre es " + nombre.value +
    " y me gustaría hacer un pedido de " + tipoEncargo.value + ".";

  // detalles de la tarta personalizada
  if (tipoEncargo.value === "Tarta personalizada") {
    if (bizcocho.value === "" || relleno.value === "" || personas.value === "") {
      return "Completa el bizcocho, el relleno y el número de personas.";
    }

    mensaje = mensaje + " He elegido bizcocho de " + bizcocho.value +
      ", relleno de " + relleno.value +
      " y una tarta para " + personas.value + ".";

    if (toppings.value !== "") {
      mensaje = mensaje + " También me gustaría añadir estos toppings: " + toppings.value + ".";
    }
  }

  // detalles del pack de cookies
  if (tipoEncargo.value === "Cookies") {
    if (pack.value === "") {
      return "Elige el pack de cookies que quieres pedir.";
    }

    mensaje = mensaje + " He elegido el " + pack.value + ".";
  }

  return mensaje + " Alérgenos o intolerancias: " + crearTextoAlergenos() + ".";
};

// Aquí muestro el mensaje preparado
const mostrarMensaje = () => {
  mensajePedido.textContent = crearMensaje();
  resultado.classList.remove("formulario__resultado--oculto");
};

// Aquí cierro el mensaje
const cerrarMensaje = () => {
  resultado.classList.add("formulario__resultado--oculto");
};

// ======================================= EVENTOS ====================================================
document.addEventListener("DOMContentLoaded", mostrarOpciones);
tipoEncargo.addEventListener("change", mostrarOpciones);
formulario.addEventListener("click", marcarAlergeno);
botonPreparar.addEventListener("click", mostrarMensaje);
botonCerrar.addEventListener("click", cerrarMensaje);