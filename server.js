import { createServer } from "node:http";
import createdebug from "debug";

import app from "./app.js";

const debug = createdebug("express-locallibrary-tutorial:server");

const port = Number(process.env.PORT ?? 3000);

if (!Number.isInteger(port) || port <= 0 || port > 65535)
  throw new RangeError(`PORT must be an integer between 0 and 65535`);

app.set("port", port);

const server = createServer(app);

server.on("error", (err) => {
  throw new Error(`Failed for start server: {cause: err }`);
});

server.on("listening", () => {
  debug(`Listening on port ${server.address()}`);
});

server.listen(port, () => {console.log("Rodando: http://localhost:3000/users")});
