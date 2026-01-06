// Generare un numero random da 1 a 6 per il giocatore:
let giocatore = Math.floor(Math.random() * 6 + 1);
console.log("Giocatore:", giocatore);

// Generare un numero random da 1 a 6 per il computer:
let computer = Math.floor(Math.random() * 6 + 1);
console.log("Computer:", computer);

//Confronto i valori per stabilire il vincitore:
if (giocatore > computer) {
  console.log("Ha vinto il giocatore!");
} else if (computer > giocatore) {
  console.log("Ha vinto il computer!");
} else {
  console.log("Pareggio!");
}
