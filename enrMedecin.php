<?php
require_once 'connect.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $database = new Database();
    $conn = $database->getConnection();
    
    
    $nom_complet = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $mot_de_passe = password_hash($_POST['password'], PASSWORD_DEFAULT);
    $date_naissance = $_POST['dob'];
    $genre = $_POST['gender'];
    $telephone = htmlspecialchars($_POST['phone']);
    $adresse = htmlspecialchars($_POST['address']);
    $specialite = $_POST['b1']; 
    $experience = htmlspecialchars($_POST['medical_conditions']);
    
    try {
        $sql = "INSERT INTO medecins 
                VALUES (:nom_complet, :email, :mot_de_passe, :date_naissance, :genre, :telephone, :adresse, :specialite, :experience)";


        //stmt pour l'execution securisée
        $stmt = $conn->prepare($sql);
        
        $stmt->bindParam(':nom_complet', $nom_complet);
        $stmt->bindParam(':email', $email);
        $stmt->bindParam(':mot_de_passe', $mot_de_passe);
        $stmt->bindParam(':date_naissance', $date_naissance);
        $stmt->bindParam(':genre', $genre);
        $stmt->bindParam(':telephone', $telephone);
        $stmt->bindParam(':adresse', $adresse);
        $stmt->bindParam(':specialite', $specialite);
        $stmt->bindParam(':experience', $experience);
        
        if ($stmt->execute()) {
            header("Succes");
            exit();
        }
        
    } catch(PDOException $e) {
header("l'email existe deja");
exit();
    }
}
?>