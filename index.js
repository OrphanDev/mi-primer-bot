require('dotenv').config();
const fetch = require('node-fetch');

async function obtenerChiste() {
  const respuesta = await fetch('https://official-joke-api.appspot.com/random_joke');
  const datos = await respuesta.json();
  return `${datos.setup} ... ${datos.punchline}`;
}

async function obtenerPerroAleatorio() {
  const respuesta = await fetch('https://dog.ceo/api/breeds/image/random');
  const datos = await respuesta.json();
  return datos.message;
}

async function procesarComando(mensaje) {
  try {
    if (mensaje === '/chiste') {
      const chiste = await obtenerChiste();
      return chiste;
    }

    if (mensaje === '/perro') {
      const url = await obtenerPerroAleatorio();
      return `Foto de perro: ${url}`;
    }

    return 'Comandos: /chiste | /perro';
  } catch (error) {
    return `Error: ${error.message}`;
  }
}

async function main() {
  console.log(await procesarComando('/chiste'));
  console.log('---');
  console.log(await procesarComando('/perro'));
  console.log('---');
  console.log(await procesarComando('/desconocido'));
}

main();