const fs = require('fs');
const { stringify } = require('querystring');
// fs : module bawaan dari node.js
// fungsi fs : membaca, menulis, dan mengelola file

// membuka dan membaca file JSON (data.json)
// utf-8 : membaca file sebagai teks biasa
const teks = fs.readFileSync("data.json", "utf-8");

// mengubah teks json menjadi array
const data= JSON.parse(teks);

// menampilkan isi awal dari data.json ke console
console.log("Isi Awal : ", data);

// menambah data baru ke array data 
data.push({id: 1, nama: "Vega", usia: 18});
data.push({id: 2, nama: "Nilam", usia: 20});

// Menyimpan (menulis ulang) array ke data.json
// stringify : mengubah array menjadi teks json
// null, 2: mengubah format 2 spasi/indentasi
fs.writeFileSync("data.json", JSON.stringify(data, null, 2));

console.log("Data berhasil ditambahkan");