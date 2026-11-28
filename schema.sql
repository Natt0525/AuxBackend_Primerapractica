-- Esquema MySQL 8 para Cine Aurora
-- Antes de ejecutarlo: CREATE DATABASE cine_db CHARACTER SET utf8mb4;
USE cine_db;

CREATE TABLE IF NOT EXISTS usuarios (
  id_usuario INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL,
  email VARCHAR(160) NOT NULL,
  password VARCHAR(60) NOT NULL,
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  eliminado_en DATETIME NULL,
  UNIQUE KEY uq_usuarios_username (username),
  UNIQUE KEY uq_usuarios_email (email),
  INDEX idx_usuarios_eliminado (eliminado_en)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS salas (
  id_sala INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  capacidad INT UNSIGNED NOT NULL,
  tipo ENUM('2D', '3D', 'IMAX') NOT NULL,
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  eliminado_en DATETIME NULL,
  CONSTRAINT chk_salas_capacidad CHECK (capacidad > 0),
  INDEX idx_salas_eliminado (eliminado_en)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS generos (
  id_genero INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL,
  descripcion TEXT NOT NULL,
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  eliminado_en DATETIME NULL,
  UNIQUE KEY uq_generos_nombre (nombre),
  INDEX idx_generos_eliminado (eliminado_en)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS peliculas (
  id_pelicula INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(180) NOT NULL,
  sinopsis TEXT NOT NULL,
  duracion_min INT UNSIGNED NOT NULL,
  clasificacion ENUM('ATP', '+13', '+18') NOT NULL,
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  eliminado_en DATETIME NULL,
  CONSTRAINT chk_peliculas_duracion CHECK (duracion_min > 0),
  INDEX idx_peliculas_titulo (titulo),
  INDEX idx_peliculas_eliminado (eliminado_en)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS pelicula_genero (
  id_pelicula INT UNSIGNED NOT NULL,
  id_genero INT UNSIGNED NOT NULL,
  PRIMARY KEY (id_pelicula, id_genero),
  CONSTRAINT fk_pelicula_genero_pelicula
    FOREIGN KEY (id_pelicula) REFERENCES peliculas(id_pelicula)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_pelicula_genero_genero
    FOREIGN KEY (id_genero) REFERENCES generos(id_genero)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS funciones (
  id_funcion INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  id_sala INT UNSIGNED NOT NULL,
  id_pelicula INT UNSIGNED NOT NULL,
  fecha_hora DATETIME NOT NULL,
  precio DECIMAL(10,2) UNSIGNED NOT NULL,
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  eliminado_en DATETIME NULL,
  CONSTRAINT chk_funciones_precio CHECK (precio >= 0),
  CONSTRAINT fk_funciones_sala
    FOREIGN KEY (id_sala) REFERENCES salas(id_sala)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_funciones_pelicula
    FOREIGN KEY (id_pelicula) REFERENCES peliculas(id_pelicula)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  INDEX idx_funciones_sala_fecha (id_sala, fecha_hora),
  INDEX idx_funciones_pelicula (id_pelicula),
  INDEX idx_funciones_eliminado (eliminado_en)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS clientes (
  id_cliente INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombres VARCHAR(100) NOT NULL,
  paterno VARCHAR(80) NOT NULL,
  materno VARCHAR(80) NOT NULL,
  email VARCHAR(160) NOT NULL,
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  eliminado_en DATETIME NULL,
  UNIQUE KEY uq_clientes_email (email),
  INDEX idx_clientes_eliminado (eliminado_en)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS boletos (
  id_boleto INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  id_funcion INT UNSIGNED NOT NULL,
  id_cliente INT UNSIGNED NOT NULL,
  numero_asiento INT UNSIGNED NOT NULL,
  precio_pagado DECIMAL(10,2) UNSIGNED NOT NULL,
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  eliminado_en DATETIME NULL,
  asiento_activo VARCHAR(64)
    GENERATED ALWAYS AS (
      CASE
        WHEN eliminado_en IS NULL THEN CONCAT(id_funcion, ':', numero_asiento)
        ELSE NULL
      END
    ) STORED,
  CONSTRAINT chk_boletos_asiento CHECK (numero_asiento > 0),
  CONSTRAINT chk_boletos_precio CHECK (precio_pagado >= 0),
  CONSTRAINT fk_boletos_funcion
    FOREIGN KEY (id_funcion) REFERENCES funciones(id_funcion)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_boletos_cliente
    FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  UNIQUE KEY uq_boletos_asiento_activo (asiento_activo),
  INDEX idx_boletos_funcion (id_funcion),
  INDEX idx_boletos_cliente (id_cliente),
  INDEX idx_boletos_eliminado (eliminado_en)
) ENGINE=InnoDB;
