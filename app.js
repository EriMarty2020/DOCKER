const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const VOLUME_PATH = process.env.VOLUME_PATH || '/volumen';
const FILE_NAME = 'saludo.txt';
const FILE_PATH = path.join(VOLUME_PATH, FILE_NAME);

// Asegurar que exista la carpeta del volumen
try {
  if (!fs.existsSync(VOLUME_PATH)) {
    fs.mkdirSync(VOLUME_PATH, { recursive: true });
  }
} catch (err) {
  console.error('Error creando carpeta del volumen:', err);
}

// Crear/reescribir archivo al iniciar
const contenidoInicial = `Archivo creado: ${new Date().toISOString()}\n`;
try {
  fs.writeFileSync(FILE_PATH, 'Hola Mundo', 'utf8');
  console.log(`Archivo creado en ${FILE_PATH}`);
} catch (err) {
  console.error('Error al crear el archivo inicial:', err);
}

app.get('/', (req, res) => {
  const linea = `Request recibido: ${new Date().toISOString()}\n`;
  try {
    fs.appendFileSync(FILE_PATH, linea, 'utf8');
  } catch (err) {
    console.error('Error escribiendo en el archivo:', err);
  }

  res.json({
    mensaje: "¡Hola Mundo desde Docker!",
    estado: "ok",
    archivo: FILE_PATH
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});
