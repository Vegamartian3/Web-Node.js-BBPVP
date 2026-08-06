const fs = require(`fs`);

//1. Baca isi file
const isiFile = fs.readFileSync(`data.json`, `utf-8`);

// 2. Ubah data Json menjadi array
const data = JSON.parse(isiFile);

//3. Tampilkan data.json ke console
console.log("Isi data.json", data);

//4. Tampilkan barisnya setiap satu persatu
data.forEach((item) => {
    console.log(`ID : ${item.id}, Nama: ${item.nama}, Usia: ${item.usia}`);
});