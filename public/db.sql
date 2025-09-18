CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    image TEXT,
    stock INTEGER NOT NULL
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    user_role TEXT,
    user_name TEXT,
    user_email TEXT UNIQUE NOT NULL,
    user_password TEXT NOT NULL
);

INSERT INTO products (id, name, price, image, stock) VALUES
(1, 'Gaseosa Personal', 1700, 'coca-cola.jpg', 5),
(2, 'Papas Fritas', 1500, 'margarita.jpg', 30),
(3, 'Chocolate', 1000, 'chocolatina.webp', 40),
(4, 'Galleta', 1200, 'festival.jpg', 25),
(5, 'Jugo de Caja', 1200, 'hit-jugo.jpg', 35),
(6, 'bon bon bum', 500, 'bonbom.png', 45),
(7, 'Chicles', 300, 'bubalu.png', 60),
(8, 'Cheese Tri', 1500, 'cheeseTris.jpg', 60),
(9, 'Choclitos', 1000, 'choclitos-limon.jpg', 60),
(10, 'detodito', 2000, 'detodito.jpg', 60),
(11, 'Pepsi', 1200, 'pepsi.png', 60),
(12, 'Postobon manzana', 1200, 'postobon-manzana.jpg', 60),
(13, 'Botella de Agua', 800, 'agua.png', 40),
(14, 'Chocoso', 2800, 'bimbo.png', 40),
(15, 'Gansito', 1500, 'gansito.png', 40),
(16, 'Barra GOL', 1000, 'GOL.png', 40);

INSERT INTO users (user_role, user_name, user_email, user_password) VALUES
('admin', 'El pepe', 'admin@mevb.com', 'scrypt:32768:8:1$ueGS1jlOPYdjkdkF$86c8c9599085bca15507da2a20c5c67182eeae80fa7b52ac8d4130d320a25e45c1a3409c9be626ff98cf351ab660ef73127185218b6e4834b1800644ccf87c2f'),
('client', 'Alfonso diaz', 'cliente@email.com', 'scrypt:32768:8:1$ueGS1jlOPYdjkdkF$86c8c9599085bca15507da2a20c5c67182eeae80fa7b52ac8d4130d320a25e45c1a3409c9be626ff98cf351ab660ef73127185218b6e4834b1800644ccf87c2f');