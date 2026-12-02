lo deje asi nada más -- =====================================================
-- 1. CREAR BASE DE DATOS
-- =====================================================

DROP DATABASE IF EXISTS BD_SOLPERU;

CREATE DATABASE BD_SOLPERU;

USE BD_SOLPERU;


-- =====================================================
-- 2. TABLA TRABAJADORES
-- =====================================================

CREATE TABLE trabajadores (
    id_trabajador INT AUTO_INCREMENT PRIMARY KEY,
    dni CHAR(8) NOT NULL UNIQUE,
    apellidos VARCHAR(100) NOT NULL,
    nombres VARCHAR(100) NOT NULL,
    genero ENUM('MASCULINO','FEMENINO','OTRO') NOT NULL,
    fecha_nacimiento DATE NOT NULL,
    tipo_contrato ENUM('DIRECTO','TERCERO') NOT NULL,
    estado ENUM('ACTIVO','INACTIVO') DEFAULT 'ACTIVO',
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;


-- =====================================================
-- 3. TABLA COMITES
-- =====================================================

CREATE TABLE comites (
    id_comite INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion VARCHAR(250),
    estado ENUM('ACTIVO','INACTIVO') DEFAULT 'ACTIVO'
) ENGINE=InnoDB;


-- =====================================================
-- 4. TABLA PROCESOS DE ELECCION
-- =====================================================

CREATE TABLE procesos_eleccion (
    id_proceso INT AUTO_INCREMENT PRIMARY KEY,
    id_comite INT NOT NULL,
    nombre VARCHAR(120) NOT NULL,
    objetivo VARCHAR(300) NOT NULL,
    periodo VARCHAR(20) NOT NULL,
    fecha_eleccion DATE NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fin TIME NOT NULL,
    estado ENUM(
        'PROGRAMADO',
        'HABILITADO',
        'INHABILITADO',
        'CERRADO'
    ) DEFAULT 'PROGRAMADO',
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_comite)
        REFERENCES comites(id_comite),

    CHECK (hora_inicio < hora_fin)
) ENGINE=InnoDB;


-- =====================================================
-- 5. TABLA CANDIDATOS
-- =====================================================

CREATE TABLE candidatos (
    id_candidato INT AUTO_INCREMENT PRIMARY KEY,
    id_proceso INT NOT NULL,
    id_trabajador INT NOT NULL,
    numero_lista INT NOT NULL,
    slogan VARCHAR(200) NOT NULL,
    fecha_inscripcion DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_proceso)
        REFERENCES procesos_eleccion(id_proceso),

    FOREIGN KEY (id_trabajador)
        REFERENCES trabajadores(id_trabajador),

    UNIQUE (id_proceso, id_trabajador),
    UNIQUE (id_proceso, numero_lista),

    CHECK (numero_lista BETWEEN 1 AND 5)
) ENGINE=InnoDB;


-- =====================================================
-- 6. TABLA PROPUESTAS
-- =====================================================

CREATE TABLE propuestas (
    id_propuesta INT AUTO_INCREMENT PRIMARY KEY,
    id_candidato INT NOT NULL,
    numero_propuesta INT NOT NULL,
    descripcion VARCHAR(300) NOT NULL,

    FOREIGN KEY (id_candidato)
        REFERENCES candidatos(id_candidato),

    UNIQUE (id_candidato, numero_propuesta)
) ENGINE=InnoDB;


-- =====================================================
-- 7. TABLA PARTICIPACIONES
-- Controla si el trabajador ya sufragó en un proceso.
-- =====================================================

CREATE TABLE participaciones (
    id_proceso INT NOT NULL,
    id_trabajador INT NOT NULL,
    fecha_hora DATETIME DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id_proceso, id_trabajador),

    FOREIGN KEY (id_proceso)
        REFERENCES procesos_eleccion(id_proceso),

    FOREIGN KEY (id_trabajador)
        REFERENCES trabajadores(id_trabajador)
) ENGINE=InnoDB;


-- =====================================================
-- 8. TABLA SUFRAGIOS
-- No almacena el DNI ni el ID del trabajador.
-- =====================================================

CREATE TABLE sufragios (
    id_sufragio INT AUTO_INCREMENT PRIMARY KEY,
    id_proceso INT NOT NULL,
    id_candidato INT NOT NULL,
    fecha_hora DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_proceso)
        REFERENCES procesos_eleccion(id_proceso),

    FOREIGN KEY (id_candidato)
        REFERENCES candidatos(id_candidato)
) ENGINE=InnoDB;

pasame los insert