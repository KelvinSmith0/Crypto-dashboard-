const URL =
"https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd";

export async function getCoins() {

const response =
await fetch(URL);

const data =
await response.json();

return data;

}
