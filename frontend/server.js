const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/submit", async (req, res) => {
  try {
    const response = await axios.post("http://backend:5000/submit", req.body);
    res.send(response.data);
  } catch (error) {
    res.send("Backend not reachable");
  }
});

app.listen(3000, () => {
  console.log("Frontend running on port 3000");
});
