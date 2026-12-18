//entrypoint to our backend
//top down orer matter, the order in which we define our middleware also matters
require("dotenv").config(); //import dotenv to use environmental variables
const express = require("express");//import express app
const db = require("./db"); //importing database
//const morgan = require("morgan"); //importing morgan- 3rd party middleware
//create instance of our express app
const app = express();
const cors = require("cors");

//middleware
// app.use((req, res, next)=>{
//     console.log("This is our middleware!");
//     next();
// });

//morgan middleware
// app.use(morgan("dev"));

//cors middleware
app.use(cors());
//express json middleware for creating
app.use(express.json());

//creating apis
//get- to retrive restaurats
app.get("/api/v1/restaurants", async (req, res) => {
    try {
        const results = await db.query("select * from restaurants");
        res.status(200).json(
            {
                status: "Success",
                results: results.rows.length,
                data: {
                    restaurants: results.rows,
                },
            });
    } catch (err) {
        console.log(err);
    }
}); //callback func- req-res gonna store req variable and res will store the response we send back 

//get one restauarant
app.get("/api/v1/restaurants/:id", async (req, res) => {
    try {
        const results = await db.query(`select * from restaurants where id = $1`, [req.params.id]);
        res.status(200).json(
            {
                status: "Success",
                data: {
                    restaurant: results.rows[0],
                },
            });
    } catch (err) {
        console.log(err);
    };
});

//create one restauarant
app.post("/api/v1/restaurants", async (req, res) => {
   // console.log(req.body);
    try {
        const results = await db.query(
            "insert into restaurants(name, location, price_range) values($1, $2, $3) returning *",
            [req.body.name, req.body.location, req.body.price_range]);
        //console.log(results);
        res.status(201).json(
            {
                status: "Success",
                data: {
                    restaurant: results.rows[0],
                },
            });
    } catch (err) {
        console.log(err);
    };
});

//update restaurants
app.put("/api/v1/restaurants/:id", async (req, res) => {
    try {
        const results = await db.query(
            "UPDATE restaurants SET name = $1, location = $2, price_range = $3 where id = $4 returning *",
            [req.body.name, req.body.location, req.body.price_range, req.params.id]);
        res.status(200).json(
            {
                status: "Success",
                data: {
                    restaurant: results.rows[0],
                },
            }
        );
    } catch (err) {
        console.log(err);
    };
});

//delete restaurants
app.delete("/api/v1/restaurants/:id", async(req, res) => {
    try {
        const results = await db.query(
            "DELETE FROM restaurants WHERE id=$1",
            [req.params.id]
        );
        res.status(204).json({
            status: "success",
        });
    } catch (err) {
        console.log(err);
    };
});

//tells our server which port to run on 
const port = process.env.PORT || 3001; //imort port from the env
app.listen(port, () => {
    console.log(`SERVER IS UP AND LISTENING ON PORT ${(port)}!`);
});