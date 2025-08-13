/* Loads transaction data into the database */
import fs from 'fs'; // Module for reading files
import path from 'path'; // Module for handling file paths
import csv from 'csv-parser'; // Library for parsing CSV files
import { pool } from "../db.js"; // Database connection pool

// Function to load transactions into the database
export async function cargarPrestamosAlaBaseDeDatos() {

    // Define the path to the CSV file
    const rutaArchivo = path.resolve('backend/server/data/03_transacciones.csv');
    const transacciones = []; // Array to store transaction records

    // Return a promise to handle async operations
    return new Promise((resolve, reject) => {
        // Create a readable stream from the CSV file
        fs.createReadStream(rutaArchivo)
            .pipe(csv()) // Pipe the stream into the CSV parser
            .on("data", (fila) => {
                // For each row, extract and store the required fields
                transacciones.push([
                    fila.id_transaccion,          // Transaction ID
                    fila.id_usuario,              // User ID
                    fila.numero_factura,          // Invoice number
                    fila.fecha_hora,              // Date and time
                    fila.monto,                   // Amount
                    fila.estado,                  // Status (e.g., Pendiente, Completada)
                    fila.tipo.trim(),             // Type (whitespace trimmed)
                    fila.plataforma,              // Platform
                    fila.monto_pagado             // Amount paid
                ]);
            })
            .on('end', async () => {
                try {
                    // SQL query to insert all transactions at once
                    const sql = 'INSERT INTO transacciones (id_transaccion, id_usuario, numero_factura, fecha_hora, monto, estado, tipo, plataforma, monto_pagado) VALUES ?';
                    // Execute the query with the collected data
                    const [result] = await pool.query(sql, [transacciones]);

                    // Log success message with the number of inserted rows
                    console.log(`✅ Se insertaron ${result.affectedRows} transacciones.`);
                    resolve(); // Resolve the promise on success
                } catch (error) {
                    // Log error if insertion fails
                    console.error('❌ Error al insertar transacciones:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                // Log error if there's an issue reading the file
                console.error('❌ Error al leer el archivo CSV de transacciones:', err.message);
                reject(err);
            });
    });
}   