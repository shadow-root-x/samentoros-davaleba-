// ამოცანა 1


const mode  = 'dark'
let bgColor = ''

if ( mode === 'dark') { bgColor = 'bg-dark' }
console.log ('bgColor:', bgColor )




// ამოცანა 2


const discount = 10
let displayText =`ფასდაკლება`

if(discount >= 10) {displayText = `დღის შეთავაზება ფასდაკლება ${discount}%`}
else {displayText = `ფასდაკლება  ${discount}%`}
console.log (displayText)




// ამოცანა 3


const myTimeIs =6
let displayTimeText = ''

displayTimeText = 
myTimeIs <10 ? 'დილამშვიდობის' :
myTimeIs <=14 ? 'შუადღემშვიდობის' :
myTimeIs <=20 ? 'საღამომშვიდობის' : 
''
console.log('displayTimeText:', displayTimeText)





// ამოცანა 4




let myAge = 18;
let greetText = ``

switch (true) { 
 case myAge >= 18:
greetText = 'თქვენ გაქვთ ამ გვერდის ნახვის უფლება'
break
default:
greetText = `ამ გვერდზე წვდომა შეზღუდულია`}

console.log(`greetText: `, greetText)




// ამოცანა 5


let lang =`ka`
let transText =`გამარჯობა!`


switch (lang){
    case `ka`:
        transText = `გამარჯობა!`
        break
    case `en` : 
        transText = `Hello!`
        break
    case `es`:
        transText = `Hola!`
        break
    case `gr` :
        transText = `Γειά σου!`
        break
    default :
      transText = `გამარჯობა!`}

console.log(`transText:`, transText )
 