-- Create the database
DROP DATABASE IF EXISTS ExpertSoft;
CREATE DATABASE ExpertSoft;
USE ExpertSoft;

-- User table
DROP TABLE IF EXISTS usuarios;
CREATE TABLE usuarios (
  id_usuario INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre_completo VARCHAR(100) NOT NULL,
  identificacion VARCHAR(50) NOT NULL UNIQUE,
  direccion TEXT,
  telefono VARCHAR(30) DEFAULT NULL,
  correo VARCHAR(100) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Invoice table
DROP TABLE IF EXISTS facturas;
CREATE TABLE facturas (
  numero_factura VARCHAR(20) NOT NULL PRIMARY KEY,
  periodo_facturacion VARCHAR(10) NOT NULL,
  monto_facturado DECIMAL(12,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Transaction table
DROP TABLE IF EXISTS transacciones;
CREATE TABLE transacciones (
  id_transaccion VARCHAR(10) NOT NULL PRIMARY KEY,
  id_usuario INT,
  numero_factura VARCHAR(20),
  fecha_hora DATETIME NOT NULL,
  monto DECIMAL(12,2) NOT NULL,
  estado ENUM('Pendiente','Completada','Fallida') NOT NULL,
  tipo VARCHAR(50) DEFAULT 'Pago de Factura',
  plataforma ENUM('Nequi','Daviplata') NOT NULL,
  monto_pagado DECIMAL(12,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (id_usuario) REFERENCES usuarios (id_usuario) ON DELETE SET NULL ON UPDATE CASCADE,
  FOREIGN KEY (numero_factura) REFERENCES facturas (numero_factura) ON DELETE SET NULL ON UPDATE CASCADE
);

-- Basic queries
SELECT * FROM usuarios;
SELECT * FROM facturas;
SELECT * FROM transacciones;