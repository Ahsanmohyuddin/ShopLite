import { PRODUCTS } from "./data.js";

// const categories = [
//   ...PRODUCTS.map((items) => items.category)
//     .filter((val) => val !== "" && val != null && val !== "0")
//     .filter((val, index, arr) => arr.indexOf(val) == index),
// ];

// function getProducts() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (PRODUCTS.length > 0) {
//         resolve("Inventory Available");
//       } else {
//         reject("Zero Inventory");
//       }
//       // decide: resolve or reject
//     }, 2000);
//   });
// }

// getProducts()
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// function getcategories() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (categories.length > 0) {
//         resolve(categories);
//       } else {
//         reject("Cant Get Categories");
//       }
//     }, 3000);
//   });
// }

// getcategories()
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// async function main() {
//   try {
//     let result = await Promise.all([getProducts(), getcategories()]);
//     console.log(result);
//   } catch (error) {
//     console.log(error);
//   }
// }
// main();

// function getFinalPrice(product) {
//   let discount = product.discount ?? 0;
//   if (discount !== 0) {
//     return product.price - (product.price * discount) / 100;
//   }
//   return product.price;
// }

// let discountprice = PRODUCTS.map((prod) => {
//   return { ...prod, finalPrice: getFinalPrice(prod) };
// });
// console.log(discountprice);

let min = PRODUCTS.filter(
  (val) => val.category && val.id && val.title && val.price <= 3000,
).map(({ id, title, category, price }) => ({ id, title, category, price }));

let max = PRODUCTS.filter(
  (val) => val.category && val.id && val.title && val.price >= 3000,
).map(({ id, title, category, price }) => ({ id, title, category, price }));

function getsearch(price) {
  if (price <= 3000) {
    console.log(min);
  } else {
    console.log(max);
  }
}
getsearch(3000);
