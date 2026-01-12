/* Snack 1: Somma tutti i numeri di un array */
let numbers1 = [1, 2, 3, 4, 5];

const res1=numbers1.reduce((acc,num)=>{return acc+num},0)

console.log(res1);


/* Snack 2: Filtra solo i numeri pari */
let numbers2 = [10, 15, 20, 25, 30];

const res2= numbers2.filter(n=>n%2===0)
console.log(res2);


/* Snack 3: Trasforma tutti i numeri in stringhe */
let numbers3 = [1, 2, 3];

/* Snack 4: Trova il primo numero maggiore di 10 */
let numbers4 = [4, 9, 12, 3];

/* Snack 5: Controlla se tutti i numeri sono positivi */
let numbers5 = [1, 2, -3, 4];

/* Snack 6: Controlla se almeno un numero è negativo */
let numbers6 = [1, 2, -3, 4];

/* Snack 7: Unisci tutti gli elementi in una stringa */
let words1 = ["ciao", "mondo", "JS"];

/* Snack 8: Ordina un array di numeri in ordine crescente */
let numbers7 = [5, 2, 9, 1];

/* Snack 9: Stampa tutti i numeri di un array */
let numbers8 = [1, 2, 3, 4, 5];

/* Snack 10: Somma tutti i numeri usando un for */
let numbers9 = [10, 20, 30];

/* Snack 11: Crea un array di quadrati usando for */
let numbers10 = [1, 2, 3, 4];

/* Snack 12: Conta quante stringhe hanno più di 3 lettere */
let strings1 = ["hi", "hello", "JS", "code"];

/* Snack 13: Inverti un array manualmente con for */
let numbers11 = [1, 2, 3, 4];

/* Snack 14: Fai fetch di dati da un API e stampa in console */
const apiURL1 = "https://jsonplaceholder.typicode.com/todos/1";

/* Snack 15: Fetch e salva il titolo in una variabile */
const apiURL2 = "https://jsonplaceholder.typicode.com/todos/1";

/* Snack 16: Fetch e filtra solo gli oggetti completati */
const apiURL3 = "https://jsonplaceholder.typicode.com/todos";

/* Snack 17: Moltiplica per 2 tutti i numeri > 5 usando map e filter */
let numbers12 = [2, 5, 8, 10];

/* Snack 18: Stampa solo nomi lunghi > 4 lettere da array di oggetti */
let users = [
  { name: "Anna" },
  { name: "Marco" },
  { name: "Lu" }
];

/* Snack 19: Somma dei numeri dispari di un array */
let numbers13 = [1, 2, 3, 4, 5, 6];

/* Snack 20: Fetch + stampa solo i titoli degli oggetti con userId = 1 */
const apiURL4 = "https://jsonplaceholder.typicode.com/todos";
