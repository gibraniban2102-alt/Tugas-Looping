const prompt = require("prompt-sync")();
let angka = Number(prompt("Masukkan angka perkalian: "));


for (let i = 1; i <= 5; i++) {
    let kali = angka * i;
    let hasil = angka + " x " + i + " = " + kali
    console.log(hasil);
}