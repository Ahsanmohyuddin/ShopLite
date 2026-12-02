const PRODUCTS = [
  {
    id: 1,
    title: "Wireless Mouse",
    price: 1500,
    category: "electronics",
    rating: 4,
    stock: 12,
    discount: null,
  },
  {
    id: 2,
    title: "Mechanical Keyboard",
    price: 6500,
    category: "electronics",
    rating: 5,
    stock: 5,
    discount: 10,
  },
  {
    id: 3,
    title: "Cotton T-Shirt",
    price: 1200,
    category: "clothing",
    rating: 3,
    stock: 0,
    discount: null,
  },
  {
    id: 4,
    title: "Denim Jacket",
    price: 4800,
    category: "clothing",
    rating: 4,
    stock: 7,
    discount: 15,
  },
  {
    id: 5,
    title: "JavaScript Basics Book",
    price: 2200,
    category: "books",
    rating: 5,
    stock: 20,
    discount: null,
  },
  {
    id: 6,
    title: "Notebook Pack",
    price: 450,
    category: "stationery",
    rating: 3,
    stock: 40,
    discount: 5,
  },
  {
    id: 7,
    title: "USB-C Charger",
    price: 2800,
    category: "electronics",
    rating: 4,
    stock: 0,
    discount: 20,
  },
  {
    id: 8,
    title: "Desk Lamp",
    price: 3500,
    category: "home",
    rating: 2,
    stock: 9,
    discount: null,
  },
];

const categories = [...new Set(PRODUCTS.map((items) => items.category))];

function getProducts() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (PRODUCTS.length > 0) {
        resolve("Inventory Available");
      } else {
        reject("Zero Inventory");
      }
      // decide: resolve or reject
    }, 2000);
  });
}

getProducts()
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });

function getcategories() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (categories.length > 0) {
        resolve(categories);
      } else {
        reject("Cant Get Categories");
      }
    }, 3000);
  });
}

getcategories()
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });

async function main() {
  try {
    let result = await Promise.all([getProducts(), getcategories()]);
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}
main();
