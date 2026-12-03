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

// function getsearch(name = "", price = 0, cate = "") {
//   return PRODUCTS.filter(
//     (val) =>
//       val.title.toLowerCase().includes(name.toLowerCase()) &&
//       (cate === "" || val.category.toLowerCase() === cate.toLowerCase()) &&
//       val.price >= price,
//   );
// }
// console.log(getsearch("DESK"));

function gettotalstock() {
  let stock = PRODUCTS.filter((sam) => sam.stock >= 1).map((sam) => sam.stock);
  let result = stock.reduce((acc, current) => {
    return acc + current;
  }, 0);
  return result;
}
console.log(gettotalstock());

function averagerating() {
  let rating = PRODUCTS.map((sam) => sam.rating);
  let result = rating.reduce((acc, current) => {
    return acc + current / rating.length;
  }, 0);

  return result;
}
console.log(averagerating());
