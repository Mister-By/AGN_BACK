const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createPool({
    host: process.env.DB_HOST ,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_MDP,
    port: process.env.DB_PORT,
    multipleStatements: true
}).promise();

db.on("connection",(stream)=>{
    console.log("connecté");
});


module.exports = {db};