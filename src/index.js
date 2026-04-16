import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

//criando dois itens
const item1 = await createItem("Baccarat Rouge 540 Maison Francis Kurkdjian",4.900, 16 );
const item2 = await createItem("Lost Cherry Tom Ford (Private Blend)",4.000, 2);
const item3 = await createItem("Aventus Creed",4.800, 5)
const item4 = await createItem("Delina Exclusif Parfums de Marly",3.200, 8)
const item5 = await createItem("Erba Pura Xerjoff",4.700, 10)
const item6 = await createItem("Good Girl Gone Bad (extreme linha nicho) Kilian",4.600, 13)
// adicionei dois itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
await cartService.addItem(myCart, item3);
await cartService.addItem(myCart, item4);
await cartService.addItem(myCart, item5);
await cartService.addItem(myCart, item6);

await cartService.removeItem(myCart, item1);
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item4);
await cartService.removeItem(myCart, item1);
await cartService.removeItem(myCart, item5);
await cartService.removeItem(myCart, item6);

await cartService.displaycart(myCart);
// deletei dois itens do carrinho
// await cartService.deleteItem(myCart, item2.name);
// await cartService.deleteItem(myCart, item1.name);
await cartService.calculateTotal(myCart);
