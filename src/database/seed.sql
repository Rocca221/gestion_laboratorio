-- Insert sample users
INSERT INTO users (email, password, name, role) VALUES
('admin@example.com', '$2a$10$...', 'Admin User', 'admin'),
('user@example.com', '$2a$10$...', 'Regular User', 'user');

-- Insert sample materias
INSERT INTO materias (name, description, credits) VALUES
('Matemáticas', 'Curso introductorio de matemáticas', 3),
('Física', 'Conceptos fundamentales de física', 4),
('Química', 'Química general y orgánica', 3),
('Programación', 'Introducción a la programación', 4);
