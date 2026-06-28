let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartDiv = document.getElementById("cart");

let total = 0;

cart.forEach(item=>{

    total += item.price * item.quantity;

    cartDiv.innerHTML += `

<div class="cartCard">

<img src="${item.thumbnail}">

<div>

<h2>${item.title}</h2>

<p>Price : $${item.price}</p>

<p>Quantity : ${item.quantity}</p>

<p>Total : $${item.price*item.quantity}</p>

</div>

</div>

`;

});

document.getElementById("total").innerHTML = `
Bill Summary <br><br>

Total Items : ${cart.length}<br>

Grand Total : $${total}
`;