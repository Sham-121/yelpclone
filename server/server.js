//entrypoint to our backend


require("dotenv").config(); //import dotenv to use environmental variables
//import express app
const express = require("express");


//create instance of our express app
const app = express();
const port = process.env.PORT || 3001; //imort port from the env
app.listen(port, () => {
    console.log(`SERVER IS UP AND LISTENING ON PORT ${(port)}!`);
});