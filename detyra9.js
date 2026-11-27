let notat = [8,6,10,5,9,7];
let shuma = 0;
let nota9ose10 = 0;
let tePakaluara = 0;

for (let nota of notat){
    shuma += nota;
    if (nota === 9 || nota === 10){
        nota9ose10++;
    }
    if (nota === 5){
        tePakaluara++;
    }
}
let mesatarja = shuma / notat.length;

console.log("Mesatarja:" + mesatarja);
console.log(nota9ose10);
console.log(tePakaluara);
