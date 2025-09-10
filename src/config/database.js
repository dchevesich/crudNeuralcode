const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST,          
    database: process.env.DB_NAME,      
    user: process.env.DB_USER,          
    password: process.env.DB_PASSWORD,  
    port: process.env.DB_PORT           
});


const testConnection = async () => {
    try {
        const client = await pool.connect();  
        console.log("Conexión exitosa");
        client.release();                     
    } catch (error) {
        console.error("Error:", error);
    }
};

module.exports = { pool, testConnection };