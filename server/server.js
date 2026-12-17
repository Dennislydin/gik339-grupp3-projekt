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
  const data = req.body;
  const db = new Database("./movies.db");
  try {
    const rows = db.prepare("SELECT * FROM movies;").all();
    res.status(200).json(rows);
  } catch (error) {
    res.status(404).json("Filmerna hittades inte.");
  } finally {
    db.close();
  }
});

server.post("/movies", (req, res) => {
  const data = req.body;
  const db = new Database("./movies.db");
  try {
    const rows = db
      .prepare(
        "INSERT INTO movies (title, genre, description, rating) VALUES (?,?,?,?);",
      )
      .run(data.title, data.ganre, data.description, data.rating);
    res.status(201).json({
      status: "201: Created",
      resource: data,
      header: Location,
    });
  } catch (error) {
    res.status(422).json("Gick inte att spara ny film.");
  } finally {
    db.close();
  }
});

server.delete("/movies/", (req, res) => {
  const db = new Database("./movies.db");
  const data = req.body;
  try {
    const dataDelete = db
      .prepare("DELETE FROM movies WHERE id = ?;")
      .run(data.id);
    res.status(200).json(`${data.title} togs bort.`);
  } catch (error) {
    res.status(400).json("Gick inte att ta bort filmen.");
  } finally {
    db.close();
  }
});
