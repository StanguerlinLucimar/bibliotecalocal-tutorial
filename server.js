import express from "express";
const app = express();

const port = 3000;

app.get("/", (req, res) => {
  res.end("Hello word");
});

app.listen(port, () => {
  console.log("Servidor rodando http://localhost:3000");
});
