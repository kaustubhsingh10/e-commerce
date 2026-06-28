const productContainer = document.getElementById("products");

fetch("https://dummyjson.com/products?limit=194")
  .then(res => res.json())
  .then(data => {

    data.products.forEach(product => {

      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${product.thumbnail}">

        <h2>${product.title}</h2>

        <p class="price">$${product.price}</p>

        <p class="rating">
        ⭐ ${product.rating}
        </p>

        <button onclick="viewProduct(${product.id})">
          View Details
        </button>
      `;

      
      productContainer.appendChild(card);

    });

  })
  .catch(error => console.error(error));

function viewProduct(id) {
  window.location.href = `product.html?id=${id}`;
}