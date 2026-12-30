const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Hello, World!");
});

app.get("/einfo", (req, res) => {
    res.send("Hello, World!");
});

const port = process.env.PORT || 3333;

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});
