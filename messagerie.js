// Données des patients/messages simulées
const patients = [
  {
    nom: "Jean Dupont",
    numero: "00123",
    photo: "patient1.jpg",
    messages: [
      { type: "patient", text: "Bonjour docteur, voici ma radio.", urgent: false, file: "radio1.jpg" },
      { type: "patient", text: "J’ai des douleurs fortes au dos, c’est urgent.", urgent: true },
      { type: "doctor", text: "Merci pour votre message, je regarde vos résultats." }
    ],
    tags: ["dos", "radio"]
  },
  {
    nom: "Leila Benali",
    numero: "00124",
    photo: "patient2.jpg",
    messages: [
      { type: "patient", text: "J’ai une forte migraine.", urgent: false },
      { type: "doctor", text: "Prenez du repos et prenez un antidouleur." }
    ],
    tags: ["migraine"]
  },
  {
    nom: "Omar Salah",
    numero: "00125",
    photo: "patient3.jpg",
    messages: [
      { type: "patient", text: "Douleur abdominale depuis hier.", urgent: true },
      { type: "doctor", text: "Je vous conseille un examen sanguin." }
    ],
    tags: ["abdomen", "douleur"]
  }
];

let selectedPatient = null;

// Affichage liste discussions
const chatItems = document.getElementById("chatItems");
const searchInput = document.getElementById("searchChat");

function renderChatList(filter="") {
  chatItems.innerHTML = "";
  patients.filter(p => {
    const q = filter.toLowerCase();
    return p.nom.toLowerCase().includes(q) || p.numero.includes(q) || (p.tags && p.tags.join(" ").includes(q));
  }).forEach(p => {
    const div = document.createElement("div");
    div.className = "chat-item";
    div.innerHTML = `
      <img src="${p.photo}" alt="${p.nom}">
      <div>
        <h4>${p.nom}</h4>
        <p>${p.messages[p.messages.length-1]?.text || ""}</p>
      </div>
      ${p.messages.some(m=>m.urgent)?'<span class="notif urgent"><i class="fas fa-exclamation-circle"></i></span>':''}
    `;
    div.addEventListener("click", ()=> ouvrirDiscussion(p.numero));
    chatItems.appendChild(div);
  });
}

searchInput.addEventListener("input", ()=> renderChatList(searchInput.value));

// Ouvrir discussion
function ouvrirDiscussion(numero) {
  selectedPatient = patients.find(p=>p.numero===numero);
  if(!selectedPatient) return;

  document.getElementById("patient-photo").src = selectedPatient.photo;
  document.getElementById("patient-name").innerText = selectedPatient.nom;
  document.getElementById("patient-dossier").innerText = "Dossier n° " + selectedPatient.numero;

  renderMessages();
}

function renderMessages() {
  const messagesDiv = document.getElementById("messages");
  messagesDiv.innerHTML = "";
  selectedPatient.messages.forEach(m => {
    const div = document.createElement("div");
    div.className = "message " + m.type + (m.urgent?" urgent":"");
    if(m.file) {
      const img = document.createElement("img");
      img.src = m.file;
      div.appendChild(img);
    }
    if(m.text) {
      const p = document.createElement("p");
      p.textContent = m.text;
      div.appendChild(p);
    }
    messagesDiv.appendChild(div);
  });
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Envoyer message
function envoyerMessage() {
  if(!selectedPatient) return alert("Sélectionnez un patient !");
  const input = document.getElementById("message-input");
  const text = input.value.trim();
  if(!text) return;
  selectedPatient.messages.push({ type: "doctor", text });
  renderMessages();
  input.value = "";
  renderChatList(searchInput.value);
}

// Joindre fichier
function joindreFichier(event){
  if(!selectedPatient) return alert("Sélectionnez un patient !");
  const file = event.target.files[0];
  if(!file) return;
  const msg = { type: "doctor", file: URL.createObjectURL(file), text: file.name };
  selectedPatient.messages.push(msg);
  renderMessages();
}

// Assistant IA
const chatbot = document.getElementById("chatbot");
document.getElementById("assistant-btn").addEventListener("click", ()=>{chatbot.classList.toggle("hidden");});
function toggleChat() { chatbot.classList.toggle("hidden"); }
function sendMessage(){
  const input = document.getElementById("user-input");
  const body = document.getElementById("chat-body");
  const text = input.value.trim();
  if(!text) return;
  const userMsg = document.createElement("div"); userMsg.className="user-message"; userMsg.textContent=text;
  body.appendChild(userMsg);
  const botMsg = document.createElement("div"); botMsg.className="bot-message"; botMsg.textContent="Assistant : je note docteur, je vais analyser votre demande...";
  body.appendChild(botMsg);
  input.value="";
  body.scrollTop = body.scrollHeight;
}

// Ouvrir dossier
function ouvrirDossier() {
  if(!selectedPatient) return alert("Sélectionnez un patient !");
  location.href = "consulter_dossiers.html?numero=" + encodeURIComponent(selectedPatient.numero);
}

// Initial render
renderChatList();