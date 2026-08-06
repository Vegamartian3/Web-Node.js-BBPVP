const { error } = require("node:console");

// tanpa try-catch, program akan langsung berhenti jika ada eror
console.log("program dimulai");

let hasil = 10/5;
console.log(nama); //nama belum di definisikan

console.log("program selesai");

// dengan try-catch program akan tetap berjalan walau ada eror
console.log("program dimulai");

try{
let hasil = 10/5;
console.log(nama); //nama belum di definisikan
}catch(eror){
    console.log("Terjadi error:", error.message);
}
console.log("program selesai");