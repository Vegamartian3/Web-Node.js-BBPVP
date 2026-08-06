// Array 1 dimensi
console.log("Array 1 Dimensi");
let buah = ["apel", "jeruk", "mangga", "pir"];
// menampilakn data array
console.log(buah[1]);
console.log("");

// Array object
console.log("Array Object");
let mobil = [
    {merk: "BMW", warna: "Merah", tipe: "Sedan"},
    {merk: "Toyota", warna: "Hitam", tipe: "Suv"},
    {merk: "Audi", warna: "Biru", tipe: "suv"}
];

console.log(mobil[1].tipe);
console.log(mobil[0].merk);
console.log(mobil[0].warna);
console.log("");

// panjang Array
console.log("Panjang Array");
console.log(buah.length);
console.log("");

// foreach Array
console.log("Foreach Array");
buah.forEach(function(elemen, index){
    console.log("Index ke - " + index + ":" + elemen);
});
console.log("");

// foreach Array object
console.log("Foreach Array Object");
mobil.forEach(function(item, index){
    console.log(`Mobil ke - ${index + 1}:`);
    console.log(`Merk : ${item.merk}`);
    console.log("warna : ", item.warna);
    console.log("Tipe : " + item.tipe);
});
console.log("");

// map
console.log("Array Map");
// Array Baru
let arrayWarna = mobil.map(function(item){
    return item.warna
});

console.log("arrayWarna");
console.log("");

// filter
console.log("Array Filter");
let arrayMobilFilter = mobil.filter(function(item){
    return item.tipe == "suv";
})

console.log(arrayMobilFilter);