const prompt = require('prompt-sync')();

let n = parseInt(prompt("Masukkan jumlah nilai:"));

let total = 0;

for (let i = 1; i <= n; i++) {
    let nilai = Number(prompt(`Masukkan nilai ke - ${i}:`));
    total += nilai;
}

let rataRata = total / n;

console.log("Jumlah nilai = " + total);
console.log("Rata-rata = " + rataRata);