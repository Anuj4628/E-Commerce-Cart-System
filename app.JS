const products = [
  {
    productName: "boAt Rockerz 450 Bluetooth Headphones",
    category: "Electronics",
    price: 1499,
    image: "https://i.pinimg.com/736x/f1/d4/38/f1d438d4e0a1a7064f7d7815186ccf1f.jpg"
  },
  {
    productName: "FabIndia Men's Silk Blend Kurta",
    category: "Fashion",
    price: 3590,
    image: "https://i.pinimg.com/1200x/30/69/15/306915ede554614b246c7c3ae0f60be9.jpg"
  },
  {
    productName: "Titan Neo Classic Analog Watch",
    category: "Accessories",
    price: 5495,
    image: "https://i.pinimg.com/736x/90/a4/13/90a413c00705eb2bbc5eabfd5c6fb040.jpg"
  },
  {
    productName: "Milton Thermosteel Water Bottle",
    category: "Home & Kitchen",
    price: 990,
    image: "https://i.pinimg.com/736x/da/cc/8d/dacc8dbe9dfd1bf770eaccdf04454a7f.jpg"
  },
  {
    productName: "Noise ColorFit Pulse Smartwatch",
    category: "Electronics",
    price: 1899,
    image: "https://i.pinimg.com/736x/41/e8/12/41e81236c853426bf4c5f9d2ce40b00a.jpg"
  },
  {
    productName: "Biba Women's Embroidered Anarkali",
    category: "Fashion",
    price: 4599,
    image: "https://i.pinimg.com/736x/25/76/3f/25763fd3969ddbdadb041c0679dab33b.jpg"
  },
  {
    productName: "The Man Company Charcoal Face Wash",
    category: "Grooming",
    price: 349,
    image: "https://i.pinimg.com/1200x/36/93/60/36936016b1a3e12f27b8130b5c14d437.jpg"
  },
  {
    productName: "Wildcraft Wiki Laptop Backpack",
    category: "Bags",
    price: 2199,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800"
  },
  {
    productName: "Pigeon Amaze Plus Electric Kettle",
    category: "Home & Kitchen",
    price: 695,
    image: "https://i.pinimg.com/736x/00/12/12/00121209cee421c673d8f57d3bac94ae.jpg"
  },
  {
    productName: "Lenskart Vincent Chase Sunglasses",
    category: "Accessories",
    price: 999,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800"
  },
  {
    productName: "Mamaearth Onion Hair Fall Combo",
    category: "Beauty",
    price: 899,
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800"
  },
  {
    productName: "Raymond Premium Cotton Shirt",
    category: "Fashion",
    price: 1800,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800"
  },
  {
    productName: "Prestige Omega Deluxe Cookware Set",
    category: "Home & Kitchen",
    price: 3250,
    image: "https://i.pinimg.com/736x/5f/ef/db/5fefdbfde739fedce4482b65454d0914.jpg"
  },
  {
    productName: "Fastrack Reflex Beat Fitness Band",
    category: "Electronics",
    price: 1495,
    image: "https://i.pinimg.com/736x/c5/41/7e/c5417edc6ca0aa35385273cacf268499.jpg"
  },
  {
    productName: "Amul Dark Chocolate (Pack of 3)",
    category: "Grocery",
    price: 300,
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=800"
  }
];

let secondpage = document.querySelector("#second-page");
let home = document.querySelector("#home");
let cart = document.querySelector("#cart");
let section = document.querySelector("section");

let cartItems = [];



function showProducts(){
  let sum = "";

  products.forEach(function(elem, idx){
    sum += `
    <div class="Product-card">
      <div class="img">
        <img src="${elem.image}" alt="">
      </div>

      <div class="content">
        <h3>Name: <span>${elem.productName}</span></h3>
        <h3>Category: <span>${elem.category}</span></h3>
        <h3>Price: <span>${elem.price}</span></h3>
      </div>

      <div class="btn">
        <button class="add-btn" data-id="${idx}">Add to Cart</button>
      </div>
    </div>`;
  });

  section.innerHTML = sum;
}

showProducts();

/* -------- ADD TO CART -------- */

section.addEventListener("click", function(e){

  if(e.target.classList.contains("add-btn")){
    let id = e.target.dataset.id;

    let product = products[id];

    cartItems.push(product);

    alert("Item Added to Cart");

    renderCart();
  }

});



function renderCart(){

  let data = "";

  cartItems.forEach(function(elem, idx){

    data += `
    <div class="Product-card">
      <div class="img">
        <img src="${elem.image}" alt="">
      </div>

      <div class="content">
        <h3>Name: <span>${elem.productName}</span></h3>
        <h3>Category: <span>${elem.category}</span></h3>
        <h3>Price: <span>${elem.price}</span></h3>
      </div>

      <div class="btn">
        <button onclick="removeFromCart(${idx})">Remove</button>
      </div>
    </div>`;
  });

  secondpage.innerHTML = data;

}

/* -------- REMOVE FROM CART -------- */

function removeFromCart(id){

  cartItems.splice(id,1);

  renderCart();

}



cart.addEventListener("click",function(){
  secondpage.style.display = "flex";
})

home.addEventListener("click",function(){
  secondpage.style.display = "none";
})