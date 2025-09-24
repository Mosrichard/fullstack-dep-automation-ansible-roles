const express = require("express");
const mysql = require("mysql2");
const jwt = require("jsonwebtoken");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect to MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "appuser",
  password: "AppPass123",
  database: "userdb"
});

db.connect(err => {
  if(err) console.log(err);
  else console.log("DB connected");
});

// Signup route
app.post("/api/signup", (req,res)=>{
  const {username,password} = req.body;
  db.query("INSERT INTO users(username,password) VALUES(?,?)", [username,password], (err,result)=>{
    if(err) return res.status(500).send("Error creating user");
    res.send("User created successfully");
  });
});

// Login route
app.post("/api/login", (req,res)=>{
  const {username,password} = req.body;
  db.query("SELECT * FROM users WHERE username=? AND password=?", [username,password], (err,result)=>{
    if(err) return res.status(500).send("Error");
    if(result.length>0){
      const token = jwt.sign({username}, "secretkey", {expiresIn:"1h"});
      res.json({token});
    } else {
      res.status(401).send("Invalid credentials");
    }
  });
});

// Products API
app.get("/api/products", (req,res)=>{
  const products=[
    {name:"T-shirt",price:"$19.99"},
    {name:"Sneakers",price:"$59.99"},
    {name:"Backpack",price:"$39.99"},
    {name:"Watch",price:"$99.99"},
    {name:"Hat",price:"$14.99"},
  ];
  res.json(products);
});

app.listen(5000, ()=>console.log("Backend running on http://localhost:5000"));

