// contoh 1
let day;
switch(new Date().getDay()){
    case 0:
        day = "Sunday";
        break;
    case 1:
        day = "monday";
        break;
    case 2:
        day = "Tuesday";
        break;
    case 3:
        day = "Wednesday";
        break;
    case 4:
        day = "Thursday";
        break;
    case 5:
        day = "Friday"
        break;
    case 6:
        day = "Saturday"
        break;
    default:
        day="Unknown Day";
}
console.log("Today is:" + day);
let sekarang = new Date().getDay();
console.log(sekarang);


// contoh 2
let grade ="A";

switch (grade){
    case "A":
        console.log("Sangat Baik");
        break;
    case "B":
        console.log("Baik");
        break;
    case "C":
        console.log("Cukup");
        break;
    case "D":
        console.log("Kurang");
        break;
    default:
        console.log("Nilai Tidak Valid");

}
 
