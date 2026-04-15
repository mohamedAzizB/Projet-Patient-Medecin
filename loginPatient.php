<?php
session_start();
require_once 'connect.php';

// Récupération des données du formulaire
$email = $_POST['email'];
$password = $_POST['password'];

// Vérifier si l'utilisateur existe
$sql = "SELECT id, nom_complet, mot_de_passe FROM patients WHERE email = ?";
$stmt = $conn->prepare($sql);
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if ($user) {
    // Vérifier le mot de passe
    if (password_verify($password, $user['mot_de_passe'])) {
        // Authentification réussie : créer la session
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['user_name'] = $user['nom_complet'];

        // Redirection vers la page de rendez-vous
        header("Location: rendez-vous_patient.html");
        exit();
    } else {
        // Mot de passe incorrect
        header("Location: patient.html?error=Mot de passe incorrect");
        exit();
    }
} else {
    // Email non trouvé
    header("Location: patient.html?error=Email non trouvé");
    exit();
}
?>