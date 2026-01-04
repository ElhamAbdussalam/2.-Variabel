// 1. Variabel dengan let

let nama = "ucup surucup";

// tampil data 
console.log(nama);

// kita ubah nilai variabel nama

nama = "Otong Surotong";
console.log(nama);

// 2. Variabel dengan var
var namaDepan = "Ucup";
console.log(namaDepan);
namaDepan = "Otong";
console.log(namaDepan);

// Kelakuan let
let namaBelakang = "Surucup";
{
    let namaBelakang = "Surotong";
    console.log(namaBelakang);
}
console.log(namaBelakang);

// Kelakuan var
var namaTengah = "Keren";
{
    var namaTengah = "Ganteng";
    console.log(namaTengah);
}
console.log(namaTengah);

// Kasus khusus tanpa keyword akan menjadi var
gorengan = "Bala-bala";
{
    gorengan = "Combro";
}
console.log(gorengan);

// 3. Const
const TTL = "10 Maret 2020";
console.log(TTL);
// TTL = "15 Desember 2020"; Tidak bisa dilakukan karena sudah konstantan
