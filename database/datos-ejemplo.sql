USE cine_db;

START TRANSACTION;

-- Usuario de demostración. Contraseña: CineAurora2026!
-- El valor almacenado es un hash bcrypt, nunca la contraseña en texto plano.
INSERT INTO usuarios (id_usuario, username, email, password) VALUES
  (1, 'administrador', 'admin@cineaurora.com', '$2b$12$tc9zMgcjhueNPqFCC6XsMeKyKsgEdktdzqTuJUVZ7R4Uir/4HbWFq');

-- 10 salas
INSERT INTO salas (id_sala, nombre, capacidad, tipo) VALUES
  (1, 'Sala Central', 80, '2D'),
  (2, 'Sala Horizonte', 120, 'IMAX'),
  (3, 'Sala Estelar', 90, '3D'),
  (4, 'Sala Aurora', 60, '2D'),
  (5, 'Sala Andina', 100, '3D'),
  (6, 'Sala Titán', 180, 'IMAX'),
  (7, 'Sala Cristal', 70, '2D'),
  (8, 'Sala Solaris', 110, '3D'),
  (9, 'Sala Cóndor', 140, 'IMAX'),
  (10, 'Sala Familiar', 50, '2D');

-- 10 géneros
INSERT INTO generos (id_genero, nombre, descripcion) VALUES
  (1, 'Ciencia ficción', 'Historias basadas en ciencia, tecnología y futuros posibles.'),
  (2, 'Aventura', 'Relatos centrados en viajes, desafíos y descubrimientos.'),
  (3, 'Drama', 'Historias centradas en conflictos humanos y emociones.'),
  (4, 'Comedia', 'Películas orientadas al humor y al entretenimiento.'),
  (5, 'Acción', 'Historias con enfrentamientos, persecuciones y grandes desafíos.'),
  (6, 'Terror', 'Relatos diseñados para provocar miedo y suspenso.'),
  (7, 'Animación', 'Producciones realizadas mediante técnicas de animación.'),
  (8, 'Fantasía', 'Historias con mundos imaginarios y elementos mágicos.'),
  (9, 'Romance', 'Relatos centrados en relaciones afectivas y amorosas.'),
  (10, 'Documental', 'Producciones basadas en acontecimientos y personas reales.');

-- 10 películas
INSERT INTO peliculas
  (id_pelicula, titulo, sinopsis, duracion_min, clasificacion)
VALUES
  (1, 'Horizonte de Acero', 'Una tripulación espacial descubre una señal desconocida cerca de Marte.', 128, '+13'),
  (2, 'El Tesoro de los Andes', 'Dos hermanas recorren Bolivia siguiendo las pistas de un antiguo mapa.', 112, 'ATP'),
  (3, 'La Última Carta', 'Una familia se reúne después de encontrar una carta guardada durante décadas.', 105, '+13'),
  (4, 'Vecinos en Apuros', 'Un tranquilo edificio se convierte en el escenario de una divertida confusión.', 96, 'ATP'),
  (5, 'Operación Altiplano', 'Una agente debe impedir un robo durante una carrera contra el tiempo.', 118, '+13'),
  (6, 'Ecos en la Niebla', 'Un grupo de amigos investiga extraños sonidos en un pueblo abandonado.', 101, '+18'),
  (7, 'Luna y el Bosque Azul', 'Una niña y su zorro emprenden un viaje para devolver la luz al bosque.', 89, 'ATP'),
  (8, 'El Reino de las Nubes', 'Un joven descubre una ciudad mágica escondida sobre las montañas.', 121, 'ATP'),
  (9, 'Bajo el Mismo Cielo', 'Dos músicos de ciudades diferentes se conocen durante un festival.', 110, '+13'),
  (10, 'Guardianes del Salar', 'Comunidades del altiplano protegen la naturaleza y sus tradiciones.', 84, 'ATP');

-- Relaciones coherentes entre películas y géneros
INSERT INTO pelicula_genero (id_pelicula, id_genero) VALUES
  (1, 1), (1, 5),
  (2, 2), (2, 8),
  (3, 3),
  (4, 4),
  (5, 2), (5, 5),
  (6, 6),
  (7, 2), (7, 7), (7, 8),
  (8, 2), (8, 8),
  (9, 3), (9, 9),
  (10, 10);

-- 10 clientes
INSERT INTO clientes
  (id_cliente, nombres, paterno, materno, email)
VALUES
  (1, 'María Elena', 'Flores', 'Vargas', 'maria.flores@example.com'),
  (2, 'Carlos Andrés', 'Mendoza', 'Rojas', 'carlos.mendoza@example.com'),
  (3, 'Lucía Fernanda', 'Quispe', 'Mamani', 'lucia.quispe@example.com'),
  (4, 'Jorge Luis', 'Paredes', 'Silva', 'jorge.paredes@example.com'),
  (5, 'Andrea Sofía', 'Castro', 'López', 'andrea.castro@example.com'),
  (6, 'Diego Alejandro', 'Rivera', 'Choque', 'diego.rivera@example.com'),
  (7, 'Valeria Isabel', 'Gutiérrez', 'Nina', 'valeria.gutierrez@example.com'),
  (8, 'Mateo Sebastián', 'Torrez', 'Aguilar', 'mateo.torrez@example.com'),
  (9, 'Camila Alejandra', 'Ramos', 'Condori', 'camila.ramos@example.com'),
  (10, 'Nicolás Eduardo', 'Salazar', 'Vega', 'nicolas.salazar@example.com');

-- 10 funciones futuras, una por película
INSERT INTO funciones
  (id_funcion, id_sala, id_pelicula, fecha_hora, precio)
VALUES
  (1, 2, 1, '2026-12-01 20:30:00', 45.00),
  (2, 1, 2, '2026-12-02 18:00:00', 30.00),
  (3, 4, 3, '2026-12-03 19:15:00', 28.00),
  (4, 10, 4, '2026-12-04 16:30:00', 25.00),
  (5, 6, 5, '2026-12-05 21:00:00', 48.00),
  (6, 7, 6, '2026-12-06 22:00:00', 32.00),
  (7, 3, 7, '2026-12-07 15:00:00', 27.00),
  (8, 5, 8, '2026-12-08 17:45:00', 35.00),
  (9, 8, 9, '2026-12-09 20:00:00', 36.00),
  (10, 9, 10, '2026-12-10 18:30:00', 40.00);

-- 10 boletos. Cada asiento está dentro de la capacidad de su sala.
INSERT INTO boletos
  (id_boleto, id_funcion, id_cliente, numero_asiento, precio_pagado)
VALUES
  (1, 1, 1, 15, 45.00),
  (2, 1, 2, 16, 45.00),
  (3, 2, 3, 22, 30.00),
  (4, 3, 4, 10, 28.00),
  (5, 4, 5, 8, 25.00),
  (6, 5, 6, 45, 48.00),
  (7, 6, 7, 20, 32.00),
  (8, 7, 8, 12, 27.00),
  (9, 8, 9, 31, 35.00),
  (10, 9, 10, 28, 36.00);

COMMIT;
