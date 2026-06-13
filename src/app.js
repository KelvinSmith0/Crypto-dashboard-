import {
getCoins
}
from "./api/crypto.js";

async function load(){

const coins =
await getCoins();

console.log(coins);

}

load();
