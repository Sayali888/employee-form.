const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

// In-memory storage
let employees = [];

// Routes
app.get("/", (req, res) => {
  res.render("index");
});

app.post("/add-employee", (req, res) => {
  const { name, age, department, designation, salary, location } = req.body;
  
  employees.push({
    name,
    age,
    department,
    designation,
    salary,
    location,
  });

  res.redirect("/employees");
});

app.get("/employees", (req, res) => {
  res.render("employees", { employees });
});

// Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
