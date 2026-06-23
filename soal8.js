let hasil = ""
let jumlah = 0

for(let i = 2; i <= 10; i+= 2){
    hasil += i;

    if(i < 10){
        hasil += " + ";
    }

    jumlah += i;
}

console.log(hasil + " = " + jumlah)