import { createServer } from "node:http";
import createdebug from "debug";
import mongoose from "mongoose";

import app from "./app.js";

const debug = createdebug("express-locallibrary-tutorial:server");

const port = Number(process.env.PORT ?? 3000);

if (!Number.isInteger(port) || port <= 0 || port > 65535)
  throw new RangeError(`PORT must be an integer between 0 and 65535`);

app.set("port", port);

//mongo DB config

const mongoDB =
  "mongodb+srv://stanguerlinlucimar_db_user:7UqvMfvWDNEHOudd@cluster0.bvy75ek.mongodb.net/local_library?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connection.on("error", (erro) => {
  console.error("Erro ao conectar: ", erro);
});

mongoose.connection.on("disconnected", (erro) => {
  console.error("momgoDB desconectado: Erro: ", erro);
});

mongoose.connection.on("connected", (ok) => {
  console.log("mongo conectado: ", ok);
});

await mongoose.connect(mongoDB);


//conexao com servidor
const server = createServer(app);

server.on("error", (err) => {
  throw new Error(`Failed for start server: {cause: err }`);
});

server.on("listening", () => {
  debug(`Listening on port ${server.address()}`);
});

server.listen(port, () => {
  console.log("Rodando: http://localhost:3000/users");
});
