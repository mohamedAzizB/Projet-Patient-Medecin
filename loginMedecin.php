<?php

require_once 'connect.php';

$email = $_POST['email'];
$password = $_POST['password'];


$sql = "SELECT * FROM medecins WHERE email = ?";
$stmt = $conn->prepare($sql);
$stmt->execute([$email]);
$medecin = $stmt->fetch();


if ($medecin && password_verify($password, $medecin['mot_de_passe'])) {

    $_SESSION['medecin_id'] = $medecin['id'];
      $_SESSION['medecin_nom'] = $medecin['nom_complet'];
    $_SESSION['medecin_email'] = $medecin['email'];
    $_SESSION['user_type'] = 'medecin';
    
  
    header("Location: rendez-vous_medecin.html");
} else {
 
    header("Location: medecin.html?error=Email ou mot de passe incorrect");
}
?>