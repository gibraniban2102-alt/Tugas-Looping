let hasil = "";
let jumlah = 0;

for(let i = 1; i <= 5; i += 2 ){
    hasil += i;

    if(i < 5){
        hasil += " + ";
    }

    jumlah += i;
}
 console.log(hasil + " = "  + jumlah);