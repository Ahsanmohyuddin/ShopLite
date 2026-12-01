const PRODUCTS = []
function getProducts() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (PRODUCTS.length > 0) {
        resolve(PRODUCTS); 
      } else {
        reject("No products found"); 
      }
    }, 1000); 
  });
}
getProducts();