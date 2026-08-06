function tampilkanWaktu(){
    let jam = new Date().getHours();
    let menit = new Date().getMinutes();
    let detik = new Date().getSeconds();
    // cara print 1
    console.log("Sekarang jam: " + jam + ":" + menit + ":" + detik);
    // cara print 2
    console.log(`Sekarang jam : ${jam}:${menit}:${detik}`);
}

 tampilkanWaktu();