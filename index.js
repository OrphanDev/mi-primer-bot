require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;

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

app.get('/', (req, res) => {
  res.send(`${process.env.NOMBRE} está funcionando ✅`);
});

app.get('/chiste', async (req, res) => {
  try {
    const chiste = await obtenerChiste();
    res.send(chiste);
  } catch (error) {
    res.status(500).send('Error al obtener chiste');
  }
});

app.get('/perro', async (req, res) => {
  try {
    const url = await obtenerPerroAleatorio();
    res.send(`Foto de perro: ${url}`);
  } catch (error) {
    res.status(500).send('Error al obtener perro');
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});