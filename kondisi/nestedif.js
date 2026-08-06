let minimarketStatus = "Open";
let telur = "ready";
let buah = "ready"

if(minimarketStatus.toLowerCase() == "open")
{
    console.log("Minimarket Buka");
    console.log("Saya akan membeli telur dan buah");
    if(telur.toLowerCase() == "soldout" && 
    buah.toLowerCase() =="soldout")
    {
        console.log("Telur dan Buah habis");
    }else if(telur.toLowerCase() == "soldout")
    {
        console.log("Telur habis");
    }else if(buah.toLowerCase()== "soldout")
    {
        console.log("Buah habis");
    }else{
        console.log("Semua barang tersedia");
    }
}else{
    console.log("Minimarket tutup, saya pulang lagi");
}