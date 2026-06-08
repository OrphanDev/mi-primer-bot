require('dotenv').config();

// ❌ Función que hace demasiado
function procesarUsuario(nombre, edad, email) {
  console.log("Usuario:", nombre);
  if (edad < 18) {
    console.log("Es menor de edad");
  }
  if (!email.includes("@")) {
    console.log("Email inválido");
  }
}

// ✅ Funciones separadas, cada una hace una cosa
function mostrarUsuario(nombre) {
  console.log("Usuario:", nombre);
}

function esMenorDeEdad(edad) {
  return edad < 18;
}

function esEmailValido(email) {
  return email.includes("@");
}

const nombre = "Juan";
const edad = 15;
const email = "juangmail.com";

mostrarUsuario(nombre);
console.log("¿Menor de edad?", esMenorDeEdad(edad));
console.log("¿Email válido?", esEmailValido(email));