require('dotenv').config();

async function consultarAPI(funciona) {
  try {
    console.log("Llamando a la API...");
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (!funciona) {
      throw new Error("La API no respondió");
    }
    
    console.log("✅ Respuesta exitosa:", process.env.MENSAJE);
  } catch (error) {
    console.log("❌ Error atrapado:", error.message);
    console.log("🔄 Puedes reintentar o mostrar un mensaje al usuario");
  }
}

consultarAPI(true);   // simulamos que funciona
consultarAPI(false);  // simulamos que falla