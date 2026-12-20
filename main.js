
const raqamlar = ["Гуломкадыр","муххамадкадыр","муххамадаюб"," нурмуххамад","билол","сардор","самир","шерзод","олдербек","хуснадан","ойбек","зайбек", "умар", "хабибилох", "муххамадзияой", "муххамадсолох", "розия", "зулайхон", "изоза", "яхёой"]

const juftSonlar = []
const toqSonlar= []


raqamlar.forEach(raqam =>{
if (raqam.length <= 5  ) {
    juftSonlar.push(raqam)
}else{
    toqSonlar.push(raqam)
}
})

console.log(`у кого пять букв имени: ${juftSonlar}`);
console.log(`у кого больше пяти букв имени: ${toqSonlar}`);

