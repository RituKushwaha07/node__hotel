
const express = require("express");
const app = express();
const db = require("./db");

const bodyParser = require("body-parser");
app.use(bodyParser.json())//req.body.json




app.get('/', (req, res) => {
    res.send("Welcome to our hostel")
})

//import the router file 
const personRoutes = require('./routes/personRoutes');
const menuItemRoutes = require('./routes/menuItemRoutes');


//use to router
app.use('/person', personRoutes);
app.use('/menu', menuItemRoutes); 



// const PORT = 5000;
app.listen(5000, () => {
    console.log("Listening on port 5000");
})