import mysql from "mysql2/promise";

// Create a connection pool to manage MySQL database connections efficiently
export const pool = mysql.createPool({
    host: "localhost",           // Database server host
    database: "ExpertSoft",      // Name of the database to connect to
    port: "3306",                // Port number for MySQL (default is 3306)
    user: "orlando",             // Database user
    password: "El_qpro2020",     // Password for the user
    waitForConnections: true,    // Allow connection requests to queue if all connections are in use
    connectionLimit: 10,         // Maximum number of connections in the pool
    queueLimit: 0                // No limit on queued connection requests (0 = unlimited)
});

// Function to test the database connection
async function probarConexionConLaBaseDeDatos() {
    try {
        // Attempt to get a connection from the pool
        const connection = await pool.getConnection();
        console.log('✅ Database connection successful');
        // Release the connection back to the pool
        connection.release();
    } catch (error) {
        // Log any errors that occur during connection
        console.error('❌ Database connection failed:', error.message);
    }
}

// Execute the connection test
probarConexionConLaBaseDeDatos();   