// Dependencies
import cors from "cors"
import express from "express"
import { pool } from "./db.js"

// Configuration
const app = express()
app.use(cors())
app.use(express.json())

// Get all users
app.get('/usuarios', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM usuarios');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error getting users' });
  }
});

// Create a user
app.post('/usuarios', async (req, res) => {
  const { nombre_completo, identificacion, direccion, telefono, correo } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO usuarios (nombre_completo, identificacion, direccion, telefono, correo) VALUES (?, ?, ?, ?, ?)',
      [nombre_completo, identificacion, direccion, telefono, correo]
    );
    res.json({ id_usuario: result.insertId, ...req.body });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creating user' });
  }
});

// Put Usuarios
app.put('/usuarios', async (req, res) => {
  const { id_usuario, nombre_completo, identificacion, direccion, telefono, correo } = req.body;

  try {
    const [result] = await pool.query(
      `UPDATE usuarios 
       SET nombre_completo = ?, 
           identificacion = ?, 
           direccion = ?, 
           telefono = ?, 
           correo = ?
       WHERE id_usuario = ?`,
      [nombre_completo, identificacion, direccion, telefono, correo, id_usuario]
    );

    res.json({ id_usuario, ...req.body });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error updating user' });
  }
});

// Detele Usuarios
app.delete('/usuarios', async (req, res) => {
  const { id_usuario } = req.body;

  try {
    const [result] = await pool.query(
      'DELETE FROM usuarios WHERE id_usuario = ?',
      [id_usuario]
    );

    res.json({ message: 'Usuario eliminado correctamente', id_usuario });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error deleting user' });
  }
});


// Get all invoices
app.get('/facturas', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM facturas');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error getting invoices' });
  }
});

// Create an invoice
app.post('/facturas', async (req, res) => {
  const { numero_factura, periodo_facturacion, monto_facturado } = req.body;
  try {
    await pool.query(
      'INSERT INTO facturas (numero_factura, periodo_facturacion, monto_facturado) VALUES (?, ?, ?)',
      [numero_factura, periodo_facturacion, monto_facturado]
    );
    res.json(req.body);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creating invoice' });
  }
});

// Update invoice 
app.put('/facturas', async (req, res) => {
  const { numero_factura, periodo_facturacion, monto_facturado } = req.body;

  try {
    await pool.query(
      `UPDATE facturas 
       SET periodo_facturacion = ?, 
           monto_facturado = ?
       WHERE numero_factura = ?`,
      [periodo_facturacion, monto_facturado, numero_factura]
    );

    res.json(req.body);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error updating invoice' });
  }
});

// Delete invoice 
app.delete('/facturas', async (req, res) => {
  const { numero_factura } = req.body;

  try {
    await pool.query('DELETE FROM facturas WHERE numero_factura = ?', [numero_factura]);
    res.json({ message: 'Factura eliminada correctamente', numero_factura });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error deleting invoice' });
  }
});


// Get all transactions
app.get('/transacciones', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM transacciones');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error getting transactions' });
  }
});

// Create a transaction
app.post('/transacciones', async (req, res) => {
  const { id_transaccion, id_usuario, numero_factura, fecha_hora, monto, estado, tipo, plataforma, monto_pagado } = req.body;
  try {
    await pool.query(
      `INSERT INTO transacciones 
      (id_transaccion, id_usuario, numero_factura, fecha_hora, monto, estado, tipo, plataforma, monto_pagado) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id_transaccion, id_usuario, numero_factura, fecha_hora, monto, estado, tipo, plataforma, monto_pagado]
    );
    res.json(req.body);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creating transaction' });
  }
});

// put Transacciones
app.put('/transacciones', async (req, res) => {
  const { id_transaccion, id_usuario, numero_factura, fecha_hora, monto, estado, tipo, plataforma, monto_pagado } = req.body;

  try {
    await pool.query(
      `UPDATE transacciones 
       SET id_usuario = ?, 
           numero_factura = ?, 
           fecha_hora = ?, 
           monto = ?, 
           estado = ?, 
           tipo = ?, 
           plataforma = ?, 
           monto_pagado = ?
       WHERE id_transaccion = ?`,
      [id_usuario, numero_factura, fecha_hora, monto, estado, tipo, plataforma, monto_pagado, id_transaccion]
    );

    res.json(req.body);
  } catch (error) {
    console.error("Error al actualizar transacción:", error.sqlMessage || error);
    res.status(500).json({ error: 'Error updating transaction' });
  }
});

// Detele Transacciones
app.delete('/transacciones', async (req, res) => {
  const { id_transaccion } = req.body;

  try {
    await pool.query('DELETE FROM transacciones WHERE id_transaccion = ?', [id_transaccion]);
    res.json({ message: 'Transacción eliminada correctamente', id_transaccion });
  } catch (error) {
    console.error("Error al eliminar transacción:", error.sqlMessage || error);
    res.status(500).json({ error: 'Error deleting transaction' });
  }
});


// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});