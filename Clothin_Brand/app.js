// 🧥 20 REAL PRODUCTS (ALL WITH WORKING IMAGE LINKS)
let products = [
{ id:1, name:"Black Baggy Jeans", price:45, rating:4.6, img:"https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg" },
{ id:2, name:"Blue Loose Denim", price:40, rating:4.4, img:"https://images.pexels.com/photos/934063/pexels-photo-934063.jpeg" },
{ id:3, name:"Vintage Wide Jeans", price:50, rating:4.7, img:"https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg" },
{ id:4, name:"Ripped Street Jeans", price:48, rating:4.3, img:"https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg" },
{ id:5, name:"Cargo Baggy Denim", price:55, rating:4.8, img:"https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg" },
{ id:6, name:"Light Blue Oversized", price:42, rating:4.2, img:"https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg" },
{ id:7, name:"Grey Street Jeans", price:46, rating:4.5, img:"https://images.pexels.com/photos/1124466/pexels-photo-1124466.jpeg" },
{ id:8, name:"Ultra Baggy Fit", price:60, rating:4.9, img:"https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg" },
{ id:9, name:"Washed Black Denim", price:47, rating:4.4, img:"https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg" },
{ id:10, name:"Retro Blue Jeans", price:44, rating:4.3, img:"https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg" },
{ id:11, name:"Loose Fit Cargo", price:58, rating:4.7, img:"https://images.pexels.com/photos/1916818/pexels-photo-1916818.jpeg" },
{ id:12, name:"Dark Denim Baggy", price:52, rating:4.6, img:"https://images.pexels.com/photos/4041686/pexels-photo-4041686.jpeg" },
{ id:13, name:"Skater Jeans", price:43, rating:4.2, img:"https://images.pexels.com/photos/1007013/pexels-photo-1007013.jpeg" },
{ id:14, name:"Urban Wide Jeans", price:49, rating:4.5, img:"https://images.pexels.com/photos/532220/pexels-photo-532220.jpeg" },
{ id:15, name:"Ice Blue Baggy", price:41, rating:4.3, img:"https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg" },
{ id:16, name:"Heavy Denim Fit", price:63, rating:4.8, img:"https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg" },
{ id:17, name:"Streetwear Black Loose", price:47, rating:4.4, img:"https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg" },
{ id:18, name:"Minimal Baggy Jeans", price:45, rating:4.5, img:"https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg" },
{ id:19, name:"Extra Wide Denim", price:65, rating:4.9, img:"https://images.pexels.com/photos/934063/pexels-photo-934063.jpeg" },
{ id:20, name:"Classic Street Fit", price:46, rating:4.4, img:"https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg" }
];

let cart = [];
let wish = [];

// DISPLAY PRODUCTS
function show(){
    let grid = document.getElementById("productGrid");
    grid.innerHTML = "";

    products.forEach(p => {
        grid.innerHTML += `
        <div class="card">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>💰 $${p.price}</p>
            <p>⭐ ${p.rating}</p>

            <button onclick="addCart(${p.id})">Add to Cart</button>
            <button onclick="addWish(${p.id})">❤️</button>
            <button onclick="wa('${p.name}',${p.price})">WhatsApp</button>
        </div>`;
    });
}

// CART
function addCart(id){
    cart.push(products.find(p => p.id === id));
    document.getElementById("cartCount").innerText = cart.length;
}

// WISHLIST
function addWish(id){
    wish.push(products.find(p => p.id === id));
}

// CART PANEL
function toggleCart(){
    document.getElementById("cartPanel").classList.toggle("active");

    let div = document.getElementById("cartItems");
    div.innerHTML = "";

    cart.forEach(c => {
        div.innerHTML += `<p>${c.name} - $${c.price}</p>`;
    });
}

// WHATSAPP
function wa(name, price){
    window.open("https://wa.me/234XXXXXXXXXX?text=" +
    encodeURIComponent(`I want ${name} - $${price}`));
}

// CHECKOUT
function checkout(){
    let msg = "Order:\n";
    cart.forEach(c => msg += `- ${c.name} $${c.price}\n`);

    window.open("https://wa.me/234XXXXXXXXXX?text=" + encodeURIComponent(msg));
}

// SEARCH
document.getElementById("search").addEventListener("input", e => {
    let val = e.target.value.toLowerCase();
    let filtered = products.filter(p => p.name.toLowerCase().includes(val));

    let grid = document.getElementById("productGrid");
    grid.innerHTML = "";

    filtered.forEach(p => {
        grid.innerHTML += `
        <div class="card">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>$${p.price}</p>
            <p>⭐ ${p.rating}</p>
        </div>`;
    });
});

// INIT
show();