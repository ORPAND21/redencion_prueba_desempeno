// Imports the data loading functions for users, invoices, and transactions
import { cargarLibrosAlaBaseDeDatos } from "./load_facturas.js";        // Function to load invoice data
import { cargarPrestamosAlaBaseDeDatos } from "./load_transacciones.js"; // Function to load transaction data
import { cargarUsuariosAlaBaseDeDatos } from "./load_usuarios.js";      // Function to load user data

// Immediately Invoked Function Expression (IIFE) to run the seed process
(async () => {
    try {
        // Log start of the seeding process
        console.log('🚀 Iniciando seeders...');

        // Load data in sequence: first users, then invoices, then transactions
        await cargarUsuariosAlaBaseDeDatos();       // Insert users
        await cargarLibrosAlaBaseDeDatos();         // Insert invoices
        await cargarPrestamosAlaBaseDeDatos();      // Insert transactions

        // Success message after all seeders complete
        console.log('✅ Todos los seeders ejecutados correctamente.');
    } catch (error) {
        // Log any error that occurs during the seeding process
        console.error('❌ Error ejecutando los seeders:', error.message);
    } finally {
        // Exit the process once done (whether success or error)
        process.exit();
    }
})();   