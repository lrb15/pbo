class Makanan {
    constructor(nama) {
        this.nama = nama;
    }

    // Method untuk menghitung diskon
    // Untuk belanja minimal senilai 100 ribu mendapatkan diskon 20%
    // Untuk belanja minimal senilai 50 ribu mendapatkan diskon 10%
    // Untuk belanja dibawah 50 ribu tidak mendapat diskon
    hitungDiskon(total) {
        if (total >= 100000) {
            return 0.20; // 0.20 == 20/100 | 20%
        } else if (total >= 50000) {
            return 0.10; // 0.10 == 10/100 | 10%
        } else {
            return 0; //0 == 0% | tidak mendapat diskon
        }
    }
}

class Burger extends Makanan {
    #harga;
    #jumlah;
    // #total;
    // #diskon;
    // #bayar;
    constructor(harga,jumlah) {
        super('Burger'); // inheritance dari parent Makanan -> property nama dari parent
        this.harga = harga; // property #harga menggunakan setter harga
        this.jumlah = jumlah; // property #jumlah menggunakan setter jumlah
    }

    // Getter harga untuk property #harga
    get harga() {
        return (this.#harga) ? this.#harga : '[Harga tidak valid]';
    }
    // Setter jumlah untuk property #jumlah
    set harga(n) {
        this.#harga = Number.isInteger(n) ? n : undefined;
    }

    // Getter jumlah untuk property #jumlah
    get jumlah() {
        return (this.#jumlah) ? this.#jumlah : '[Jumlah tidak valid]';;
    }
    // Setter jumlah untuk property #jumlah
    set jumlah(n) {
        this.#jumlah = Number.isInteger(n) ? n : undefined;
    }

    // getter total untuk memberikan total 
    get total() {
        if (this.#harga && this.#jumlah){
            return this.#harga * this.#jumlah;
        }
        return 0; //return 0 juga bisa digunakan sebagai false
    }
    // setter total untuk mengubah total tapi total tidak bisa diubah secara manual hanya dari operasi harga dan jumlah
    set total(n) {
        console.log(`property total tidak bisa diubah secara manual!!`);
    }

    // getter diskon untuk memberikan diskon
    get diskon() {
        if (this.total){
            return this.hitungDiskon(this.total);
        }
        return 0; //return 0 juga bisa digunakan sebagai false
    }
    // setter total untuk mengubah total tapi total tidak bisa diubah secara manual hanya dari method parent dan total
    set diskon(n) {
        console.log(`property diskon tidak bisa diubah secara manual!!`);
    }

    // Getter bayar untuk memberikan harga total setelah diskon
    get bayar() {
        if (this.total) {
            return this.total - (this.diskon * this.total);
        }
        return 0; //return 0 juga bisa digunakan sebagai false
    }
    // setter bayar tidak bisa diubah secara manual hanya melalu operasi dari total dan diskon
    set bayar(n) {
        console.log(`property bayar tidak bisa diubah secara manual!!`);
    }

    hitungTotal(){
        if (this.#harga && this.#jumlah) {
            console.log(`Nama Makanan : ${this.nama}`);
            console.log(`Harga: Rp.${this.harga} | Jumlah: ${this.jumlah}`);
            console.log(`Total Harga: Rp.${this.total}`);
            console.log(`Diskon: ${(this.diskon * 100)}%`);
            console.log(`Total: Rp.${this.bayar}`)
            console.log('=========================||')
            return
        }
        console.log("|-----------------------------------|");
        console.log("| - Harga atau Jumlah tidak valid - |");
        console.log("|-----------------------------------|");
    }
}

class Salad extends Makanan {
    #harga;
    #jumlah;
    // #total;
    // #diskon;
    // #bayar;
    constructor(harga,jumlah) {
        super('Salad'); // inheritance dari parent Makanan -> property nama dari parent
        this.harga = harga; // property #harga menggunakan setter harga
        this.jumlah = jumlah; // property #jumlah menggunakan setter jumlah
    }

    // Getter harga untuk property #harga
    get harga() {
        return (this.#harga) ? this.#harga : '[Harga tidak valid]';
    }
    // Setter jumlah untuk property #jumlah
    set harga(n) {
        this.#harga = Number.isInteger(n) ? n : undefined;
    }

    // Getter jumlah untuk property #jumlah
    get jumlah() {
        return (this.#jumlah) ? this.#jumlah : '[Jumlah tidak valid]';;
    }
    // Setter jumlah untuk property #jumlah
    set jumlah(n) {
        this.#jumlah = Number.isInteger(n) ? n : undefined;
    }

    // getter total untuk memberikan total 
    get total() {
        if (this.#harga && this.#jumlah){
            return this.#harga * this.#jumlah;
        }
        return 0; //return 0 juga bisa digunakan sebagai false
    }
    // setter total untuk mengubah total tapi total tidak bisa diubah secara manual hanya dari operasi harga dan jumlah
    set total(n) {
        console.log(`property total tidak bisa diubah secara manual!!`);
    }

    // getter diskon untuk memberikan diskon
    get diskon() {
        if (this.total){
            return this.hitungDiskon(this.total); // Inherited Method hitungDiskon dari class Makanan (Parent)
        }
        return 0; //return 0 juga bisa digunakan sebagai false
    }
    // setter total untuk mengubah total tapi total tidak bisa diubah secara manual hanya dari method parent dan total
    set diskon(n) {
        console.log(`property diskon tidak bisa diubah secara manual!!`);
    }

    // Getter bayar untuk memberikan harga total setelah diskon
    get bayar() {
        if (this.total) {
            return this.total - (this.diskon * this.total);
        }
        return 0; //return 0 juga bisa digunakan sebagai false
    }
    // setter bayar tidak bisa diubah secara manual hanya melalu operasi dari total dan diskon
    set bayar(n) {
        console.log(`property bayar tidak bisa diubah secara manual!!`);
    }

    hitungTotal(){
        if (this.#harga && this.#jumlah) {
            console.log(`Nama Makanan : ${this.nama}`);
            console.log(`Harga: Rp.${this.harga} | Jumlah: ${this.jumlah}`);
            console.log(`Total Harga: Rp.${this.total}`);
            console.log(`Diskon: ${(this.diskon * 100)}%`);
            console.log(`Total: Rp.${this.bayar}`)
            console.log('=========================||')
            return
        }
        console.log("|-----------------------------------|");
        console.log("| - Harga atau Jumlah tidak valid - |");
        console.log("|-----------------------------------|");
    }
}

// Belanja total 100,000 diskon 20%
// Membuat object dari class Burger
const burger1 = new Burger(10000,10);
burger1.hitungTotal(); // akan berhasil memberikan output

console.log("");

// Belanja total 54,000 diskon 10%
// Membuat object dari class Salad
const salad1 = new Salad(6000,9);
salad1.hitungTotal(); // akan berhasil memberikan output

console.log("");

// Belanja total 40,000 diskon 0%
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


// Kekurangan salad dan burger meiliki isi yang hampir 100% sama
// mungkin lebih baik jika sebagian setter dan getter ada di class Makanan
// tapi di Makanan hanya ada property nama 