const path = require("path");
const express = require("express");
const hbs = require("hbs");
const forecast = require("../../weather-app/app");

const app = express();

// Define paths for Express config
const publicDirectoryPath = path.join(__dirname, "../public");
const viewsPath = path.join(__dirname, "../templates/views");
const partialsPath = path.join(__dirname, "../templates/partials");

// Setup static directory to serve
app.use(express.static(publicDirectoryPath));

// Setup handlebars engine and views location
app.set("view engine", "hbs");
app.set("views", viewsPath);
hbs.registerPartials(partialsPath);

app.get("", (req, res) => {
  res.render("index", {
    title: "Weather App",
    name: "Ahmed Hesham",
  });
});

app.get("/help", (req, res) => {
  res.render("help", {
    title: "Help",
    name: "Ahmed Hesham",
    message: "This is my message for you go to hell",
  });
});

app.get("/about", (req, res) => {
  res.render("about", { name: "Ahmed Hesham", title: "About Me" });
});

app.get("/weather", (req, res) => {
  if (!req.query.address) {
    return res.send({
      error: "You must provide an address",
    });
  }
  forecast(req.query.address, (error, data = {}) => {
    if (error) {
      return res.send({ error });
    }
    res.send({
      forecast: data,
      address: req.query.address,
    });
  });
  // res.send({
  //   forecast: "It is sunny",
  //   location: "San Francisco",
  // });
});

app.get("/products", (req, res) => {
  if (!req.query.search) {
    return res.send({
      error: "You must provide a search term",
    });
  }
  console.log(req.query.search);
  res.send({
    products: [],
  });
});

app.use("/help", (req, res) => {
  res.status(404).render("error", { message: "Help article not found" });
});

app.use((req, res) => {
  res.status(404).render("error", { message: "Page not found" });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
