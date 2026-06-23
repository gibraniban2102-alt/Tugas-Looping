const prompt=require('prompt-sync')();

let n = 8; 

console.log(`Masukkan Jumlah Perkalian: ${n}`);

let header = "*\t";
for (let i = 1; i <= n; i++) {
    header += i + "\t";
}
console.log(header);

for (let i = 1; i <= n; i++) {
    
    process.stdout.write(i + "\t");
    
    for (let j = 1; j <= n; j++) {
        let hasil = i * j;
        process.stdout.write(hasil + "\t");
    }
        
    console.log(); 
}