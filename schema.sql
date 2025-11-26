-- Schema SQL pour livresgourmands
DROP DATABASE IF EXISTS livresgourmands;
CREATE DATABASE IF NOT EXISTS livresgourmands;
USE livresgourmands;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100),
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('client','editeur','gestionnaire','administrateur') DEFAULT 'client',
    actif BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) UNIQUE,
    description TEXT
);

CREATE TABLE IF NOT EXISTS ouvrages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(255),
    auteur VARCHAR(255),
    isbn VARCHAR(20) UNIQUE,
    description TEXT,
    prix DECIMAL(10,2),
    stock INT DEFAULT 0,
    categorie_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (categorie_id) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS panier (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT,
    actif BOOLEAN DEFAULT true,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS panier_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    panier_id INT,
    ouvrage_id INT,
    quantite INT DEFAULT 1,
    prix_unitaire DECIMAL(10,2),
    FOREIGN KEY (panier_id) REFERENCES panier(id),
    FOREIGN KEY (ouvrage_id) REFERENCES ouvrages(id)
);

CREATE TABLE IF NOT EXISTS commandes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT,
    date DATETIME DEFAULT CURRENT_TIMESTAMP,
    total DECIMAL(10,2),
    statut ENUM('en_cours','payee','annulee','expediee') DEFAULT 'en_cours',
    adresse_livraison TEXT,
    mode_livraison VARCHAR(100),
    mode_paiement VARCHAR(100),
    payment_provider_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS commande_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    commande_id INT,
    ouvrage_id INT,
    quantite INT,
    prix_unitaire DECIMAL(10,2),
    FOREIGN KEY (commande_id) REFERENCES commandes(id),
    FOREIGN KEY (ouvrage_id) REFERENCES ouvrages(id)
);

CREATE TABLE IF NOT EXISTS listes_cadeaux (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(255),
    proprietaire_id INT,
    code_partage VARCHAR(255) UNIQUE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (proprietaire_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS liste_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    liste_id INT,
    ouvrage_id INT,
    quantite_souhaitee INT DEFAULT 1,
    FOREIGN KEY (liste_id) REFERENCES listes_cadeaux(id),
    FOREIGN KEY (ouvrage_id) REFERENCES ouvrages(id)
);

CREATE TABLE IF NOT EXISTS avis (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT,
    ouvrage_id INT,
    note INT CHECK (note >=1 AND note <=5),
    commentaire TEXT,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(client_id, ouvrage_id),
    FOREIGN KEY (client_id) REFERENCES users(id),
    FOREIGN KEY (ouvrage_id) REFERENCES ouvrages(id)
);

CREATE TABLE IF NOT EXISTS commentaires (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT,
    ouvrage_id INT,
    contenu TEXT,
    valide BOOLEAN DEFAULT false,
    date_soumission TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_validation TIMESTAMP NULL,
    valide_par INT NULL,
    FOREIGN KEY (client_id) REFERENCES users(id),
    FOREIGN KEY (ouvrage_id) REFERENCES ouvrages(id),
    FOREIGN KEY (valide_par) REFERENCES users(id)
);