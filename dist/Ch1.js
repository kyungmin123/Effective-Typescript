"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let city = 'new york city';
console.log(city.toUpperCase());
// console.log(city.toUppercase); // 에러
const states = [
    { name: 'Alabama', capital: 'Montgomery' },
    { name: 'Alsaka', capital: 'Juneau' },
    { name: 'Arizona', capital: 'Phoenix' },
    // ...
];
for (const state of states) {
    //console.log(state.capitol); // 에러
    console.log(state.capital);
}
//# sourceMappingURL=ch1.js.map