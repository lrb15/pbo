

class Makanan {
    constructor(nama) {
        this.nama = nama;
    }
    hitungDiskon(total) {
        if (total >= 100000) {
            return 0.2;
        } else if (total >= 50000) {
            return 0.1;
        } else {
            return 0;
        }
    }
}

class Burger extends Makanan {
    constructor(harga,jumlah) {
        super('Burger');
        this.harga = harga;
        this.jumlah = jumlah;
        this.total = harga * jumlah;
        this.diskon = this.hitungDiskon(this.total);
        this.bayar = this.total - (this.diskon * this.total);
    }

    printStruck(){
        console.log(`Nama Makanan : ${this.nama}`);
        console.log(`Harga: ${this.harga} | Jumlah: ${this.jumlah}`);
        console.log(`Total Harga: ${this.total}`);
        console.log(`Diskon: ${(this.diskon * 100)}%`);
        console.log(`Total: ${this.bayar}`)
        console.log('=========================||')
    }
}

class Salad extends Makanan {
    constructor(harga,jumlah) {
        super('Salad');
        this.harga = harga;
        this.jumlah = jumlah;
        this.total = harga * jumlah;
        this.diskon = this.hitungDiskon(this.total);
        this.bayar = this.total - (this.diskon * this.total);
    }

    printStruck(){
        console.log(`Nama Makanan : ${this.nama}`);
        console.log(`Harga: ${this.harga} | Jumlah: ${this.jumlah}`);
        console.log(`Total Harga: ${this.total}`);
        console.log(`Diskon: ${(this.diskon * 100)}%`);
        console.log(`Total: ${this.bayar}`)
        console.log('=========================||')
    }
}

const burger1 = new Burger(10000,10);
burger1.printStruck();

console.log("");

const salad1 = new Salad(6000,9);
salad1.printStruck();