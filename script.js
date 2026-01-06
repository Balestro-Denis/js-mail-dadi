// Creo una lista mail di invitati:
const invitati = [
  "denis@gmail.com",
  "andrea@gmail.com",
  "giacomo@gmail.com",
  "pietro@gmail.com",
  "carlo@gmail.com",
  "pierpaolo@gmail.com",
];

//Chideo l'email all'utente:
const emailUtente = prompt("Inserisci la tua email:");

//Scopro se l'email è stata trovata:
let trovato = false;

//Ciclo for per controllare l'email:
for (let i = 0; i < invitati.length; i++) {
  if (emailUtente === invitati[i]) {
    trovato = true;
  }
}

//Meassaggio:
if (trovato) {
  console.log("Accesso consentito, benvenuto alla festa");
} else {
  console.log("Accesso negato,non fai parte degli invitati");
}
