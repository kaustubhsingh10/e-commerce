const params = new URLSearchParams(window.location.search);
const id = params.get("id");

let currentProduct;

fetch(`https://dummyjson.com/products/${id}`)
  .then(res => res.json())
  .then(product => {

    currentProduct = product;

    document.getElementById("product").innerHTML = `
      <div class="details">

        <img src="${product.thumbnail}" alt="${product.title}">

        <div>

          <h1>${product.title}</h1>

          <p>${product.description}</p>

          <h2>$${product.price}</h2>

          <p>⭐ ${product.rating}</p>

          <p><b>Brand:</b> ${product.brand}</p>

          <p><b>Category:</b> ${product.category}</p>

          <button onclick="addToCart()">
            🛒 Add To Cart
          </button>

        </div>

      </div>
    `;
  })
  .catch(error => console.error(error));

function addToCart() {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const item = cart.find(p => p.id === currentProduct.id);

  if (item) {
    item.quantity++;
  } else {
    currentProduct.quantity = 1;
    cart.push(currentProduct);
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Product added to cart!");

  // Optional: Redirect to the cart page
  // window.location.href = "cart.html";
}