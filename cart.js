let cartItems = [];

// Load from localStorage on page load
window.onload = function () {
    let storedCart = localStorage.getItem("cart");
    if (storedCart) {
        cartItems = JSON.parse(storedCart);
        updateCartUI();
    }
};

// Add movie with name, image & price
function addToCart(name, image, price) {
    // Find the item in the cart
    const existingItem = cartItems.find(item => item.name === name);

    if (existingItem) {
        // If the item exists, increment its quantity
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        // If it's a new item, add it to the cart with a quantity of 1
        cartItems.push({ name, image, price, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    alert("Item added to cart!");
}

// Update cart UI
function updateCartUI() {
    // Use reduce to calculate the total number of items
    const totalItems = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
    document.getElementById("cart-count").innerText = totalItems;

    let cartList = document.getElementById("cart-items");
    cartList.innerHTML = "";

    let total = 0;
    if (cartItems.length === 0) {
        cartList.innerHTML = "<li class='empty-cart-message'>Your cart is empty.</li>";
    } else {
        cartItems.forEach((item, index) => {
            const subtotal = item.price * (item.quantity || 1);
            total += subtotal;

            let li = document.createElement("li");
            li.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <span>${item.name} - ₹${item.price} x ${item.quantity || 1} = ₹${subtotal}</span>
                <button class="remove-btn" onclick="removeFromCart(${index})">❌</button>
            `;
            cartList.appendChild(li);
        });
    }

    document.getElementById("cart-total").innerText = `Total: ₹${total}`;
}

// Remove item from cart
function removeFromCart(index) {
    const item = cartItems[index];
    if (item.quantity > 1) {
        item.quantity--;
    } else {
        cartItems.splice(index, 1);
    }
    saveCart();
    updateCartUI();
}

// Clear cart
function clearCart() {
    cartItems = [];
    saveCart();
    updateCartUI();
    alert("Cart cleared!");
}

// Show/hide cart
function toggleCart() {
    let cart = document.getElementById("cart");
    cart.style.display = (cart.style.display === "block") ? "none" : "block";
}

// Checkout function
function checkout() {
    if (cartItems.length > 0) {
        const total = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
        alert(`Thank you for your purchase! Your total is ₹${total}.`);
        clearCart();
        toggleCart(); // Close the cart after checkout
    } else {
        alert("Your cart is empty. Please add items before checking out.");
    }
}

// Save to localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cartItems));
}

// ✅ SEARCH FUNCTIONALITY
document.getElementById("searchInput").addEventListener("input", function () {
    let filter = this.value.toLowerCase();
    let movies = document.querySelectorAll(".movie-card");

    movies.forEach(card => {
        let title = card.dataset.title.toLowerCase();
        if (title.includes(filter)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

// ⭐ Interactive Rating System
document.querySelectorAll(".rating").forEach(ratingDiv => {
    let movieTitle = ratingDiv.getAttribute("data-title");
    let savedRating = localStorage.getItem("rating_" + movieTitle);

    // Restore saved rating on load
    if (savedRating) {
        highlightStars(ratingDiv, savedRating);
        ratingDiv.querySelector(".rating-value").innerText = savedRating + "/5";
    }

    // Add click event for stars
    ratingDiv.querySelectorAll("i").forEach(star => {
        star.addEventListener("click", function () {
            let value = this.getAttribute("data-value");

            // Save rating in localStorage
            localStorage.setItem("rating_" + movieTitle, value);

            // Highlight stars
            highlightStars(ratingDiv, value);

            // Update text rating
            ratingDiv.querySelector(".rating-value").innerText = value + "/5";
        });
    });
});

// Function to highlight stars
function highlightStars(ratingDiv, value) {
    ratingDiv.querySelectorAll("i").forEach(star => {
        if (star.getAttribute("data-value") <= value) {
            star.classList.remove("fa-star-o");
            star.classList.add("fa-star", "active");
        } else {
            star.classList.remove("fa-star", "active");
            star.classList.add("fa-star-o");
        }
    });
}