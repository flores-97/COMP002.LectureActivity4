let myGundam = ["RX-78", "RX-78_mk_II", "Barbatos", "Barbatos_Lupus", "Barbatos_Lupus_Rex" ];

// console.log(myGundam[0]);
// console.log(myGundam[4]);
//The numbers that had to be passed were 0-3 because arrays start at 0 onward.

function iterate(myGundam){
    for (let i = 0; i < myGundam.length; i++) { 
        console.log(`myGundam[${i}]: ${myGundam[i]}`);
    } 
    return myGundam;
}

console.log(`myGundam Elements`);
iterate(myGundam);

console.log(`*********************************************`);
console.log(`Console log after pushing.`);
myGundam.push(`Gusion_Rebake`);
myGundam.push(`Gusion_Rebake_Full_City`);
myGundam.push(`Vidar`);
myGundam.push(`Kimaris_Vidar`);
myGundam.push(`Bael`);
iterate(myGundam);

console.log(`*********************************************`);
console.log(`Console log after popping.`);
myGundam.pop();
myGundam.pop();
myGundam.pop();
iterate(myGundam);

console.log(`*********************************************`);
let myBadGundam = [`Zaku`];
console.log(myBadGundam.length);