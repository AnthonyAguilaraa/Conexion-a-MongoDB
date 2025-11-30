// index.js
// Carga las variables de entorno definidas en el archivo .env (como PORT y MONGO_URI)
require('dotenv').config(); 
// Express es un framework para crear aplicaciones web en Node.js
const express = require('express');
// Importa la función dbConnection desde el archivo db.js
const { dbConnection } = require('./db'); 

// Crea una nueva aplicación Express
const app = express();

// Middleware para leer y parsear el cuerpo de las solicitudes HTTP que tengan formato JSON
app.use(express.json());

// Llama a la función dbConnection para conectar a la base de datos
dbConnection();

// Ruta raíz de prueba
app.get('/', (req, res) => {
    res.json({
        ok: true, // Responde con "ok: true" para indicar que la API está funcionando
        msg: 'API funcionando y conectada a Mongo' // Mensaje adicional para mostrar que la conexión a MongoDB es exitosa
    });
});
// Escucha las peticiones en el puerto especificado en el archivo .env (usando process.env.PORT)
app.listen(process.env.PORT, () => {
    console.log(`Servidor corriendo en puerto ${process.env.PORT}`);
});