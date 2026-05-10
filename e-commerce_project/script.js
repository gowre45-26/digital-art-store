const products = [

    { id: 1, name: "postercolours", price: 999, image:"image/postal.jpg" ,category:"art"},
    { id: 2, name: "Sketch book", price: 1199, image: "image/book.jpeg",category:"art" },
    { id: 3, name: "brushes", price: 699, image: "image/brush.jpeg",category:"art" },
    { id: 4, name: "canvas", price: 399, image: "image/mark.jpeg" ,category:"art"},
    { id: 5, name: "alcoholic markers", price: 1599, image:"image/alc.jpeg" ,category:"art"},
    { id: 6, name: "camera", price: 74999, image: "image/cam.jpeg" ,category:"digital"},
    { id: 7, name: "mac book14", price: 199999, image: "image/mac.jpeg" ,category:"digital"},
    { id: 8, name: "iphone14", price: 44999, image: "image/i14.jpeg" ,category:"digital"},
    { id: 9, name: "gaming_headphones", price: 1999, image: "image/speed.jpeg" ,category:"gaming"},
    { id: 10, name: "ps5", price: 54999, image: "image/ps.jpeg" ,category:"gaming"},

];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* DISPLAY PRODUCTS */

function displayProducts(items){

    const productContainer =
    document.getElementById("products");

    productContainer.innerHTML = "";

    items.forEach(product => {

        productContainer.innerHTML += `

        <div class="product-card">

            <img src="${product.image}">

            <h3>${product.name}</h3>

            <div class="rating">
                ⭐⭐⭐⭐⭐
            </div>

            <p>₹${product.price}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>

        </div>
        `;
    });
}

/* SHOW PRODUCTS */

displayProducts(products);

/* FILTER CATEGORY */

function filterCategory(category){

    if(category === 'all'){

        displayProducts(products);
    }

    else{

        const filteredProducts =
        products.filter(product =>
            product.category === category
        );

        displayProducts(filteredProducts);
    }
}

/* ADD TO CART */

function addToCart(id){

    const item =
    products.find(product => product.id === id);

    const existingItem =
    cart.find(product => product.id === id);

    if(existingItem){

        existingItem.qty =
        (existingItem.qty || 1) + 1;
    }

    else{

        cart.push({
            ...item,
            qty:1
        });
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    alert("Added to Cart");
}

/* UPDATE CART COUNT */

function updateCartCount(){

    let totalCount = 0;

    cart.forEach(item => {

        totalCount += item.qty || 1;
    });

    document.getElementById("cartCount")
    .innerText = totalCount;
}

updateCartCount();

/* SEARCH */

document.getElementById("search")
.addEventListener("keyup", function(){

    const value =
    this.value.toLowerCase();

    const filtered =
    products.filter(product =>
        product.name
        .toLowerCase()
        .includes(value)
    );

    displayProducts(filtered);
});