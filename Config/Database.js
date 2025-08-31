const mysql=require('mysql2/promise');
require('dotenv').config();

const db=mysql.createPool({
    host:process.env.DB_HOST||"localhost",
    user:process.env.DB_USER||"root",
    password:process.env.DB_PASSWORD||"",
    database:process.env.DB_NAME||"encurtador_db",
    waitForConnections:true,
    connectionLimit:process.env.DB_CONNECTION_LIMIT||10,
});

module.exports=db;