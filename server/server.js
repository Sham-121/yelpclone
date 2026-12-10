//entrypoint to our backend
//top down orer matter, the order in which we define our middleware also matters
require("dotenv").config(); //import dotenv to use environmental variables
const express = require("express");//import express app
const morgan = require("morgan"); //importing morgan- 3rd party middleware
//create instance of our express app
const app = express();

//middleware
app.use((req, res, next)=>{
    console.log("This is our middleware!");
    next();
});


//creating apis
//get- to retrive restaurats
app.get("/api/v1/restaurants", (req, res) => {
    console.log("route handler for get restos ran!");
    res.status(200).json(
        {
            status: "Success",
            data: {
                restaurant: ["Macds", "Wendy's", "KFC"],
            },

        }
    );
}); //callback func- req-res gonna store req variable and res will store the response we send back 

//get one restauarant
app.get("/api/v1/restaurants/:id", (req, res) => {
    console.log(req);
});

//create one restauarant
app.post("/api/v1/restaurants", (req, res) => {
    console.log(req);
});




const port = process.env.PORT || 3001; //imort port from the env
app.listen(port, () => {
    console.log(`SERVER IS UP AND LISTENING ON PORT ${(port)}!`);
});