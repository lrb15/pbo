import { Burger, Salad } from "./mbs.js";


// Membuat object dari class Burger
const burger1 = new Burger(10000,10);
burger1.hitungTotal(); // akan berhasil memberikan output

console.log("");

// Membuat object dari class Salad
const salad1 = new Salad(6000,9);
salad1.hitungTotal(); // akan berhasil memberikan output


// Membuat object dari class Burger
const burgernodiskon = new Burger(10000,4);
burgernodiskon.hitungTotal(); // akan berhasil memberikan output

console.log('');

// Mencoba merubah total diskon dan bayar secara manual
// akan gagal dan tidak berubah karna encapsulation tidak mengizinkan perubahan
burger1.total = 20000;
salad1.diskon = 10000;
salad1.bayar = 1000000;


console.log('');


// Uji coba dengan object dari class Salad | akan menghasilkan output tidak valid
const saladsalah = new Salad('10000', 10); // memasukan string pada constructor yang seharusnya hanya integer
saladsalah.hitungTotal(); // akan memunculkan output harga atau jumlah tidak valid

// mengecek satu" untuk melihat isi dari object saladsalah, class Salad ketika terjadi kesalahan input
console.log('Cek Harga:', saladsalah.harga);
console.log('Cek Jumlah:', saladsalah.jumlah);
console.log('Cek Total:', saladsalah.total);
console.log('Cek Diskon:', saladsalah.diskon);
console.log('Cek Bayar(total setelah diskon):', saladsalah.bayar);
