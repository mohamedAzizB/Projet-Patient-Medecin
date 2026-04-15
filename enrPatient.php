<?php
require_once 'connect.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
   
    
 
    $nom_complet = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $mot_de_passe = password_hash($_POST['password'], PASSWORD_DEFAULT);
    $date_naissance = $_POST['dob'];
    $genre = $_POST['gender'];
   $telephone = htmlspecialchars($_POST['phone']);
    $adresse = htmlspecialchars($_POST['address']);
    $profession = htmlspecialchars($_POST['occupation']);
    $antecedents_medicaux = htmlspecialchars($_POST['medical_conditions']);
    
    try {
       
        $sql = "INSERT INTO patients 
        (nom_complet, email, mot_de_passe, date_naissance, genre, telephone, adresse, profession, antecedents_medicaux)
        VALUES (:nom_complet, :email, :mot_de_passe, :date_naissance, :genre, :telephone, :adresse, :profession, :antecedents_medicaux)";
        //stmt pour l'execution securisée
        $stmt = $conn->prepare($sql);
        
        // Liaison des paramtres
        $stmt->bindParam(':nom_complet', $nom_complet);
        $stmt->bindParam(':email', $email);
        $stmt->bindParam(':mot_de_passe', $mot_de_passe);
        $stmt->bindParam(':date_naissance', $date_naissance);
        $stmt->bindParam(':genre', $genre);
        $stmt->bindParam(':telephone', $telephone);
        $stmt->bindParam(':adresse', $adresse);
        $stmt->bindParam(':profession', $profession);
        $stmt->bindParam(':antecedents_medicaux', $antecedents_medicaux);
        
    if ($stmt->execute()) {
            header("Location: patient.html");
            exit();
    }
        
    } catch(Exception $e) {

     header("Location: patient_account.html?msg=email_deja_utilisé");
    }
}
?>
