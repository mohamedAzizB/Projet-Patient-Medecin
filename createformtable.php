<?php
require_once 'connect.php';

try {

  
    $sql = "
    CREATE TABLE IF NOT EXISTS patients (
        id INT PRIMARY KEY AUTO_INCREMENT,
        nom_complet VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        mot_de_passe VARCHAR(255) NOT NULL,
        date_naissance DATE NOT NULL,
        genre ENUM('F', 'M', 'other'),
        telephone VARCHAR(20),
        adresse TEXT,
        profession VARCHAR(100),
        antecedents_medicaux TEXT
    );

    CREATE TABLE IF NOT EXISTS medecins (
        id INT PRIMARY KEY AUTO_INCREMENT,
        nom_complet VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        mot_de_passe VARCHAR(255) NOT NULL,
        date_naissance DATE NOT NULL,
        genre ENUM('F', 'M', 'other'),
        telephone VARCHAR(20),
        adresse TEXT,
        specialite ENUM('Cardiologue', 'Dermatologue', 'Pédiatre', 'Ophtalmologue', 'Dentiste', 'Gynécologue', 'Neurologue', 'ORL', 'Rhumatologue') NOT NULL,
        experience TEXT
    );

    CREATE TABLE IF NOT EXISTS rendez_vous (
        id INT PRIMARY KEY AUTO_INCREMENT,
        patient_id INT,
        medecin_id INT,
        date_rdv DATE NOT NULL,
        heure_rdv TIME NOT NULL,
        specialite VARCHAR(50) NOT NULL,
        statut ENUM('confirmé', 'annulé', 'terminé', 'en_attente') DEFAULT 'en_attente',
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE SET NULL,
        FOREIGN KEY (medecin_id) REFERENCES medecins(id) ON DELETE SET NULL
    );
    ";
    
    $conn->exec($sql);
echo "Base de données créée avec succès!";
    
} catch(PDOException $e) {
    echo "Erreur: " . $e->getMessage();}
?>