/* Loads user data into the database */
import fs from 'fs'; // Module for reading files
import path from 'path'; // Module for handling file paths
import csv from 'csv-parser'; // Library for parsing CSV files
import { pool } from "../db.js"; // Database connection pool

// Function to load users into the database
export async function cargarUsuariosAlaBaseDeDatos() {

    // Define the path to the CSV file
    const rutaArchivo = path.resolve('backend/server/data/01_usuarios.csv');
    const usuarios = []; // Array to store user records

    // Return a promise to handle async operations
    return new Promise((resolve, reject) => {
        // Create a readable stream from the CSV file
        fs.createReadStream(rutaArchivo)
            .pipe(csv()) // Pipe the stream into the CSV parser
            .on("data", (fila) => {
                // For each row, extract and store the required fields
                usuarios.push([
                    fila.id_usuario,              // User ID
                    fila.nombre_completo.trim(),  // Full name (whitespace trimmed)
                    fila.identificacion,          // Identification number
                    fila.direccion.trim(),        // Address (whitespace trimmed)
                    fila.correo,                  // Email address
                    fila.telefono                 // Phone number
                ]);
            })
            .on('end', async () => {
                try {
                    // SQL query to insert all users at once
                    const sql = 'INSERT INTO usuarios (id_usuario, nombre_completo, identificacion, direccion, correo, telefono) VALUES ?';
                    // Execute the query with the collected data
                    const [result] = await pool.query(sql, [usuarios]);

                    // Log success message with the number of inserted rows
                    console.log(`✅ Se insertaron ${result.affectedRows} autores.`);
                    resolve(); // Resolve the promise on success
                } catch (error) {
                    // Log error if insertion fails
                    console.error('❌ Error al insertar usuarios:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                // Log error if there's an issue reading the file
                console.error('❌ Error al leer el archivo CSV de usuarios:', err.message);
                reject(err);
            });
    });
}   