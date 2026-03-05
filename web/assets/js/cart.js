

async function loadCartItems() {
    const popup = new Notification();
    try {
        const response = await fetch("LoadCartItems");
        if (!response.ok) {
            throw new Error("Failed to load cart items");
        }
        const json = await response.json();

        if (json.status) {
            //console.log(json);
            const cartItemsContainer = document.getElementById("cart-items");
            cartItemsContainer.innerHTML = "";

            let totalQuantity = 0;
            let subtotal = 0;

            json.cartItems.forEach((cartItem) => {
                const book = cartItem.book;
                const qty = cartItem.qty;
                const price = book.price;
                const subTotal = qty * price;

                totalQuantity += qty;
                subtotal += subTotal;

                const card = `
                    <div class="cart-item-card mb-4" id="cart-item-${book.id}">
                        <div class="row g-0">
                            <div class="col-md-2">
                                <img src="book-images\\${book.id}\\image1.png" alt="${book.title}" class="img-fluid book-img">
                            </div>
                            <div class="col-md-7 p-3">
                                <h5>${book.title}</h5>
                                <p class="text-muted">by ${book.author.name}</p>
                                <p><strong>Rs. ${price.toFixed(2)}</strong></p>
                            </div>
                            <div class="col-md-3 p-3 d-flex flex-column justify-content-between">
                                <div class="text-end">
                                    <button class="btn-remove" data-id="${book.id}" aria-label="Remove item">
                                        <i class="fas fa-trash-alt"></i>
                                    </button>
                                </div>
                                <div class="quantity-control mt-2">
                                    <button class="quantity-btn" onclick="decreaseQty(${book.id})">−</button>
                                    <input type="text" class="quantity-input" value="${qty}" data-id="${book.id}" readonly>
                                    <button class="quantity-btn" onclick="increaseQty(${book.id})">+</button>
                                </div>
                                <div class="mt-2 text-end">
                                    <small>Total: <strong>Rs. ${(subTotal).toFixed(2)}</strong></small>
                                </div>
                            </div>
                        </div>
                    </div>
                `;

                cartItemsContainer.innerHTML += card;
            });

            // Update cart summary
            document.getElementById("order-total-quantity").textContent = totalQuantity;
            document.getElementById("subtotal").textContent = `Rs. ${subtotal.toFixed(2)}`;
            //document.getElementById("shipping").textContent = `Rs. 300.00`; // Fixed shipping
//            const tax = subtotal * 0.08;
//            document.getElementById("tax").textContent = `Rs. ${tax.toFixed(2)}`;
            const total = subtotal;
            document.getElementById("order-total-amount").textContent = `Rs. ${total}`;

            // Show cart summary if there are items
            const emptyCart = document.getElementById("empty-cart");
            const cartSummary = document.getElementById("cart-summary");
            if (json.cartItems.length > 0) {
                emptyCart.classList.add("d-none");
                cartSummary.classList.remove("d-none");
            } else {
                emptyCart.classList.remove("d-none");
                cartSummary.classList.add("d-none");
            }
        } else {
            popup.error({
                message: json.message
            });
        }
    } catch (error) {
        popup.error({
            message: "Cart Items loading failed..."
        });
    }
}

function increaseQty(id) {
    const item = document.querySelector(`#cart-item-${id}`);
    if (item) {
        const quantityInput = item.querySelector(".quantity-input");
        const currentQty = parseInt(quantityInput.value);
        quantityInput.value = currentQty + 1;
        updateCartItem(id, currentQty + 1);
    }
}

function decreaseQty(id) {
    const item = document.querySelector(`#cart-item-${id}`);
    if (item) {
        const quantityInput = item.querySelector(".quantity-input");
        const currentQty = parseInt(quantityInput.value);
        if (currentQty > 1) {
            quantityInput.value = currentQty - 1;
            updateCartItem(id, currentQty - 1);
        }
    }
}

// Update cart item on backend
async function updateCartItem(bookId, newQty) {
    const popup = new Notification();
    try {
        const response = await fetch(`UpdateCartItem`, {
            method: "POST",
            headers: {"Content-Type": "application/x-www-form-urlencoded"},
            body: `bookId=${bookId}&qty=${newQty}`
        });

        const json = await response.json();
        if (json.status) {
            // Update UI immediately
            const input = document.querySelector(`.quantity-input[data-id="${bookId}"]`);
            if (input)
                input.value = newQty;

            // Reload cart to refresh totals
            loadCartItems();
        } else {
            popup.error({message: json.message});
        }
    } catch (error) {
        popup.error({message: "Failed to update quantity."});
        console.error("Update error:", error);
    }
}

document.addEventListener('click', (e) => {
    if (e.target.closest('.btn-remove')) {
        e.preventDefault();
        const id = parseInt(e.target.closest('.btn-remove').dataset.id);
        removeItemAnimation(id);
    }
});

async function removeItemAnimation(bookId) {
    const popup = new Notification();
    const card = document.getElementById(`cart-item-${bookId}`);
    if (!card)
        return;

    // Animate out
    card.style.transition = "all 0.3s ease";
    card.style.opacity = '0';
    card.style.transform = 'translateX(30px)';

    setTimeout(async () => {
        try {
            const response = await fetch(`RemoveCartItem?bookId=${bookId}`, {
                method: "DELETE"
            });

            const json = await response.json();

            if (json.status) {
                // Show success message
                popup.success({
                    message: json.message || "Item removed from cart successfully."
                });
                // Reload cart to update totals and UI
                loadCartItems();
            } else {
                // Restore card if backend fails
                card.style.opacity = '1';
                card.style.transform = 'translateX(0)';
                popup.error({
                    message: json.message || "Failed to remove item."
                });
            }
        } catch (error) {
            console.error("Remove item error:", error);
            // Restore card on network error
            card.style.opacity = '1';
            card.style.transform = 'translateX(0)';
            popup.error({
                message: "Network error. Could not remove item."
            });
        }
    }, 300);
}
//
//function proceedToCheckout() {
//    if (document.querySelectorAll(".cart-item-card").length > 0) {
//        const btn = document.querySelector('.btn-checkout');
//        btn.textContent = 'Redirecting...';
//        btn.disabled = true;
//        setTimeout(() => {
//            window.location.href = 'checkout.html';
//        }, 800);
//    }
//}