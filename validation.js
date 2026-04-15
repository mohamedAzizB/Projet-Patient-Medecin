
// Validation du formulaire d'inscription patient
function validatePatientForm() {
    const form = document.querySelector('form');
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    // Vérifier les champs vides
    for (let input of inputs) {
        if (!input.value.trim()) {
            showError(input, 'Ce champ est obligatoire');
            isValid = false;
        } else {
            clearError(input);
        }
    }

    

    // Obtenir les valeurs du formulaire
    const name = document.querySelector('input[name="name"]').value.trim();
    const email = document.querySelector('input[name="email"]').value.trim();
    const dob = document.querySelector('input[name="dob"]').value;
    const phone = document.querySelector('input[name="phone"]').value.trim();
    const password = document.querySelector('input[name="password"]').value;
    const confirmPassword = document.querySelector('input[name="confirm_password"]').value;

    // Validation du nom
    if (name.length < 2) {
        showError(document.querySelector('input[name="name"]'), 'Le nom doit contenir au moins 2 caractères');
        isValid = false;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError(document.querySelector('input[name="email"]'), 'Veuillez entrer une adresse email valide');
        isValid = false;
    }

    // Validation de la date de naissance
    if (!isValidDate(dob)) {
        showError(document.querySelector('input[name="dob"]'), 'Veuillez entrer une date de naissance valide');
        isValid = false;
    } else if (!isValidAge(dob)) {
        showError(document.querySelector('input[name="dob"]'), 'Vous devez avoir au moins 1 an et pas plus de 120 ans');
        isValid = false;
    }

    // Validation du numéro de telephone
    if (isNaN(phone) || phone.length!=8) {
        showError(document.querySelector('input[name="phone"]'), 'Veuillez entrer un numéro de téléphone valide');
        isValid = false;
    }

    // Validation du mot de passe
    if (password.length < 6) {
        showError(document.querySelector('input[name="password"]'), 'Le mot de passe doit contenir au moins 6 caractères');
        isValid = false;
    }

    if (!hasUpperCase(password)) {
        showError(document.querySelector('input[name="password"]'), 'Le mot de passe doit contenir au moins une majuscule');
        isValid = false;
    }

    if (!hasLowerCase(password)) {
        showError(document.querySelector('input[name="password"]'), 'Le mot de passe doit contenir au moins une minuscule');
        isValid = false;
    }

    if (!hasNumber(password)) {
        showError(document.querySelector('input[name="password"]'), 'Le mot de passe doit contenir au moins un chiffre');
        isValid = false;
    }

    // Confirmation du mot de passe
    if (password !== confirmPassword) {
        showError(document.querySelector('input[name="confirm_password"]'), 'Les mots de passe ne correspondent pas');
        isValid = false;
    }

    return isValid;
}

// Validation du formulaire d'inscription médecin
function validateDoctorForm() {
    const form = document.querySelector('form');
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    // Vérifier les champs vides
    for (let input of inputs) {
        if (!input.value.trim()) {
            showError(input, 'Ce champ est obligatoire');
            isValid = false;
        } else {
            clearError(input);
        }
    }



    // Obtenir les valeurs du formulaire
    const name = document.querySelector('input[name="name"]').value.trim();
    const email = document.querySelector('input[name="email"]').value.trim();
    const dob = document.querySelector('input[name="dob"]').value;
    const phone = document.querySelector('input[name="phone"]').value.trim();
    const specialty = document.querySelector('input[name="b1"]:checked');
    const password = document.querySelector('input[name="password"]').value;
    const confirmPassword = document.querySelector('input[name="confirm_password"]').value;
    const experience = document.querySelector('textarea[name="medical_conditions"]').value.trim();

    // Validation du nom
    if (name.length < 2) {
        showError(document.querySelector('input[name="name"]'), 'Le nom doit contenir au moins 2 caractères');
        isValid = false;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError(document.querySelector('input[name="email"]'), 'Veuillez entrer une adresse email valide');
        isValid = false;
    }

    // Validation de la date de naissance
    if (!isValidDate(dob)) {
        showError(document.querySelector('input[name="dob"]'), 'Veuillez entrer une date de naissance valide');
        isValid = false;
    } else if (!isValidDoctorAge(dob)) {
        showError(document.querySelector('input[name="dob"]'), 'Le médecin doit avoir au moins 25 ans et pas plus de 75 ans');
        isValid = false;
    }

    // Validation du numéro de téléphone
    if ( isNaN(phone) || phone.length!=8) {
        showError(document.querySelector('input[name="phone"]'), 'Veuillez entrer un numéro de téléphone valide');
        isValid = false;
    }

    // Validation de la spécialité
    if (!specialty) {
        showError(document.querySelector('input[name="b1"]'), 'Veuillez choisir une specialite');
        isValid = false;
    }

    // Validation de l'expérience
    if (experience.length < 10) {
        showError(document.querySelector('textarea[name="medical_conditions"]'), 'Veuillez décrire votre expérience plus en détail (minimum 10 caractères)');
        isValid = false;
    }

    // Validation du mot de passe
    if (password.length < 6) {
        showError(document.querySelector('input[name="password"]'), 'Le mot de passe doit contenir au moins 6 caractères');
        isValid = false;
    }

    if (!hasUpperCase(password)) {
        showError(document.querySelector('input[name="password"]'), 'Le mot de passe doit contenir au moins une majuscule');
        isValid = false;
    }

    if (!hasLowerCase(password)) {
        showError(document.querySelector('input[name="password"]'), 'Le mot de passe doit contenir au moins une minuscule');
        isValid = false;
    }

    if (!hasNumber(password)) {
        showError(document.querySelector('input[name="password"]'), 'Le mot de passe doit contenir au moins un chiffre');
        isValid = false;
    }

    // Confirmation du mot de passe
    if (password !== confirmPassword) {
        showError(document.querySelector('input[name="confirm_password"]'), 'Les mots de passe ne correspondent pas');
        isValid = false;
    }

    return isValid;
}

// Validation du formulaire de connexion
function validateLoginForm() {
    const email = document.querySelector('input[name="email"]').value.trim();
    const password = document.querySelector('input[name="password"]').value;

    // Vérifier les champs vides
        if (!email || !password) {
            alert('Veuillez remplir tous les champs');
            return false;
        }

 // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError(document.querySelector('input[name="email"]'), 'Veuillez entrer une adresse email valide');
        return false;
        }

        // Validation du mot de passe
        if (password.length < 1) {
            showError(document.querySelector('input[name="password"]'), 'Veuillez entrer votre mot de passe');
            return false;
        }

        return true;
    }

    // Validation du formulaire de rendez-vous
/*function validateAppointmentForm() {
    const specialty = document.querySelector('input[name="specialty"]:checked');
        const date = document.querySelector('input[name="appointment_date"]');
        const time = document.querySelector('input[name="appointment_time"]');

        let isValid = true;

    if (!specialty) {
        alert('Veuillez sélectionner une spécialité médicale');
                isValid = false;
            }

            if (date && !isValidFutureDate(date.value)) {
                showError(date, 'Veuillez sélectionner une date future');
                isValid = false;
    }

        if (time && !time.value) {
            showError(time, 'Veuillez sélectionner une heure');
            isValid = false;
        }

        return isValid;
}*/

// Fonctions utilitaires

// Validation de date
function isValidDate(dateString) {
                if (!dateString) return false;
                
                const date = new Date(dateString);
                return date instanceof Date && !isNaN(date);
        }

function isValidAge(dob) {
    const birthDate = new Date(dob);
    const today = new Date();
     const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        return age - 1 >= 1 && age - 1 <= 120;
    }
return age >= 1 && age <= 120;
}

function isValidDoctorAge(dob) {
    const birthDate = new Date(dob);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        return age - 1 >= 25 && age - 1 <= 75;
    }
return age >= 25 && age <= 75;
}

function isValidFutureDate(dateString) {
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reinitialiser l'heure pour une comparaison precis
return selectedDate >= today;
}


// Validation de la force du mot de passe
function hasUpperCase(str) {
    return /[A-Z]/.test(str);
}

function hasLowerCase(str) {
    return /[a-z]/.test(str);
}

function hasNumber(str) {
    return /[0-9]/.test(str);
}

// Fonctions d'affichage des erreurs
function showError(input, message) {
    clearError(input);
    
    const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = 'red';
        errorDiv.style.fontSize = '12px';
        errorDiv.style.marginTop = '5px';
        errorDiv.textContent = message;
    
    input.style.border = '2px solid red';
input.parentNode.appendChild(errorDiv);
}

function clearError(input) {
    input.style.border = '';
    
    const existingError = input.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
}

// Validation en temps réel pour une meilleure expérience utilisateur
document.addEventListener('DOMContentLoaded', function() {
    // Ajouter la validation en temps réel pour les champs email
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const email = this.value.trim();
            if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showError(this, 'Veuillez entrer une adresse email valide');
            } else {
                clearError(this);
            }
        });
    });

    // Ajouter la validation en temps réel pour les champs mot de passe
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    passwordInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const password = this.value;
            if (password && password.length < 6) {
                showError(this, 'Le mot de passe doit contenir au moins 6 caractères');
            } else {
                clearError(this);
            }
        });
    });

    // Ajouter la validation en temps réel pour les champs date
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        input.addEventListener('change', function() {
            if (this.value && !isValidDate(this.value)) {
                showError(this, 'Veuillez entrer une date valide');
            } else {
                clearError(this);
            }
        });
    });

    // Effacer les erreurs lors de la saisie
    const allInputs = document.querySelectorAll('input, textarea');
    allInputs.forEach(input => {
        input.addEventListener('input', function() {
            clearError(this);
        });
    });
});

// Exporter les fonctions pour utilisation dans HTML
window.validatePatientForm = validatePatientForm;
window.validateDoctorForm = validateDoctorForm;
window.validateLoginForm = validateLoginForm;
window.validateAppointmentForm = validateAppointmentForm;