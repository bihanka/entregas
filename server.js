const express = require('express');
const os = require('os');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
    <div style="
      font-family: sans-serif;
      text-align: center;
      padding: 50px;
    ">
      <h1>Servidor Express dentro de Docker</h1>

      <p>
        <b>Hostname del contenedor:</b>
        ${os.hostname()}
      </p>

      <p>
        <b>Plataforma OS:</b>
        ${os.type()} (${os.arch()})
      </p>

      <p>
        <b>Versión de Node.js:</b>
        ${process.version}
      </p>
    </div>
  `);
});

app.listen(PORT, () => {
  console.log(
    `Servidor escuchando internamente en http://localhost:${PORT}`
  );
});