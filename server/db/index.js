const { Pool } = require("pg"); //importing postgres for javascript
const pool = new Pool();// this is what will connect us to our postgres db

//then we are exporting query object and this pool fucntion
module.exports = {
    query: (text, params) => pool.query(text, params),
};
