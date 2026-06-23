import express from "express";

const app = express();

app.post("/", (req, res) => {
  const { input } = req.body;
});

app.listen(3000);
