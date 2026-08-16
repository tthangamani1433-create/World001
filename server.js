const express = require("express");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send("WORLD AI Server Running 🤖");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`WORLD AI running at http://localhost:${PORT}`);
});