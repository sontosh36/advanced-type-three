type Location = readonly [number, number];
const dhakaLocation: Location = [23.8103, 90.4125];
console.log(dhakaLocation[0]);

type Person = [string, number, string];
const rohan: Person = ["Rohan", 25, "Dhaka"];
const zoshim: Person = ["Zoshim", 15, "Khulna"];
console.log(rohan[0]);

type Divison = [number, number];
 function divide(a: number, b: number): Divison {
    return [Math.floor(a / b), a % b];
 }

 const result = divide(45, 12);
 console.log(result);