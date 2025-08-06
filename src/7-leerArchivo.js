const fs = require("fs");
// import fs from 'fs'

fs.readFile("./listaPersonajes.txt", "utf-8", (err, data) => {
  if (err) {
    console.error("Error al leer el archivo:", err);
    return;
  }
  console.log("datos leidos:");
  console.log(data);
});
