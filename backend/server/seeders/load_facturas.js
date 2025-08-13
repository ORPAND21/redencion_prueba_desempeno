/* Loads invoice data into the database */
import fs from 'fs'; // Module for reading files
import path from 'path'; // Module for handling file paths
import csv from 'csv-parser'; // Library for parsing CSV files
import { pool } from "../db.js"; // Database connection pool

// Function to load invoices into the database
export async function cargarLibrosAlaBaseDeDatos() {

    // Define the path to the CSV file
    const rutaArchivo = path.resolve('backend/server/data/02_facturas.csv');
    const facturas = []; // Array to store invoice records

    // Return a promise to handle async operations
    return new Promise((resolve, reject) => {
        // Create a readable stream from the CSV file
        fs.createReadStream(rutaArchivo)
            .pipe(csv()) // Pipe the stream into the CSV parser
            .on("data", (fila) => {
                // For each row, extract and store the required fields
                facturas.push([
                    fila.numero_factura,        // Invoice number
                    fila.periodo_facturacion,   // Billing period
                    fila.monto_facturado        // Billed amount
                ]);
            })
            .on('end', async () => {
                try {
                    // SQL query to insert all invoices at once
                    const sql = 'INSERT INTO facturas (numero_factura, periodo_facturacion, monto_facturado) VALUES ?';
                    // Execute the query with the collected data
                    const [result] = await pool.query(sql, [facturas]);

                    // Log success message with the number of inserted rows
                    console.log(`✅ Se insertaron ${result.affectedRows} facturas.`);
                    resolve(); // Resolve the promise on success
                } catch (error) {
                    // Log error if insertion fails
                    console.error('❌ Error al insertar facturas:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                // Log error if there's an issue reading the file
                console.error('❌ Error al leer el archivo CSV de facturas:', err.message);
                reject(err);
            });
    });
}   