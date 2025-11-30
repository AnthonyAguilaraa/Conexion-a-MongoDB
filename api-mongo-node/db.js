// db.js
// Importa Mongoose, que es una biblioteca para interactuar con MongoDB
const mongoose = require('mongoose');

// Función asíncrona para conectar a la base de datos
const dbConnection = async () => {
    try {
        // Intenta conectar con MongoDB usando la URI definida en el archivo .env (esto se obtiene a través de process.env.MONGO_URI)
        await mongoose.connect(process.env.MONGO_URI);
        
        // Si la conexión es exitosa, muestra este mensaje en la consola
        console.log('Base de datos online conectada con éxito');
        
    } catch (error) { // Si ocurre un error durante la conexión, se captura 
        // Imprime un mensaje indicando que hubo un error
        console.error('Error al iniciar la base de datos:');
        console.error(error);// Muestra el error detallado
        // Si falla la base de datos, detenemos la aplicación porque la API no serviría
        process.exit(1); 
    }
}

// Exporta la función dbConnection para que pueda ser utilizada en otros archivos
module.exports = {
    dbConnection
}