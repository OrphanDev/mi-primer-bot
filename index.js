require('dotenv').config();

function procesarComando(mensaje) {
  const partes = mensaje.split(' ');
  const comando = partes[0];
  const parametro = partes[1];

  if (comando === '/start') {
    return '¡Hola! Bienvenido al bot 🤖';
  }

  if (comando === '/ayuda') {
    return 'Comandos disponibles:\n/start\n/ayuda\n/saludo [nombre]\n/info';
  }

  if (comando === '/saludo') {
    if (!parametro) {
      return 'Uso correcto: /saludo [tu nombre]';
    }
    return `¡Hola ${parametro}! 👋`;
  }

  if (comando === '/info') {
    return `Bot: ${process.env.NOMBRE}`;
  }

  return 'Comando no reconocido. Escribe /ayuda';
}

console.log(procesarComando('/start'));
console.log('---');
console.log(procesarComando('/saludo Juan'));
console.log('---');
console.log(procesarComando('/saludo'));
console.log('---');
console.log(procesarComando('/ayuda'));