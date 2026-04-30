const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const path = require("path");

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/labDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.use(session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: true
}));

const courseRoutes = require("./routes/courseRoutes");
const userRoutes = require("./routes/userRoutes");

app.use(courseRoutes);
app.use(userRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});