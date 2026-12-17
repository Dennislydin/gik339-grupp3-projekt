const express = require("express");
const server = express(); //sedan tidigare

const Database = require("better-sqlite3");

server
  .use(express.json())
  .use(express.urlencoded({ extended: false }))
  .use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "*");
    res.header("Access-Control-Allow-Headers", "*");
    next();
  });

server.listen(3000, () => console.log("Kör på port 3000"));

server.get("/movies", (req, res) => {
  const db = new Database("./movies.db");
  db.close();
});

server.post("/movies", (req, res) => {
  const db = new Database("./movies.db");
  db.close();
});

server.delete("/movies", (req, res) => {
  const db = new Database("./movies.db");
  db.close();
});
