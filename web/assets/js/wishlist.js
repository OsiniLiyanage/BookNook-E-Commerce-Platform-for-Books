async function loadWishlistItems() {
    const popup = new Notification();
    try {
        const response = await fetch("LoadWishlistItems");
        if (!response.ok) {
            //throw new Error("Failed to load wishlist items");
            popup.Info({ message: "Add Books to wishlist!" });
        }
        const json = await response.json();

        if (json.status) {
            const container = document.getElementById("wishlist-items");
            const emptyCart = document.getElementById("empty-cart");
            if (!container) return;

            container.innerHTML = "";
            emptyCart.classList.add("d-none");

            if (json.wishlistItems.length === 0) {
                emptyCart.classList.remove("d-none");
                container.innerHTML = "";
                return;
            }

            json.wishlistItems.forEach((wishlistItem) => {
                const book = wishlistItem.book;

                const card = `
                    <div class="wishlist-item-card mb-4" id="wishlist-item-${book.id}">
                        <div class="row g-0">
                            <div class="col-md-2">
                                <img src="book-images/${book.id}/image1.png" alt="${book.title}" class="img-fluid book-img">
                            </div>
                            <div class="col-md-7 p-3">
                                <h5>${book.title}</h5>
                                <p class="text-muted">by ${book.author.name}</p>
                                <p><strong>Rs. ${book.price}</strong></p>
                            </div>
                            <div class="col-md-3 p-3 d-flex flex-column justify-content-between">
                                <div class="text-end">
                                    <button class="btn-remove" data-id="${book.id}" aria-label="Remove item">
                                        <i class="fas fa-trash-alt"></i>
                                    </button>
                                </div>
                                <div class="quantity-control mt-2">
                                    <button class="btn-move w-100" onclick="moveToCart(${book.id})">
                                        <i class="fas fa-shopping-cart me-1"></i> Move to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                container.insertAdjacentHTML('beforeend', card);
            });

            // Attach remove listeners after rendering
            document.querySelectorAll('.btn-remove').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.dataset.id);
                    removeWishlistItem(id);
                });
            });

        } else {
            popup.Info({ message: json.message });
        }
    } catch (error) {
        //popup.error({ message: "Failed to load wishlist." });
        //console.error("Wishlist load error:", error);
    }
}

async function moveToCart(bookId) {
    const popup = new Notification();

    try {
        const response = await fetch(`AddToCart?prId=${bookId}&qty=1`, { method: "GET" });
        const json = await response.json();

        if (json.status) {
            popup.success({ message: "Moved to cart!" });
            // Remove from wishlist after moving
            await removeWishlistItem(bookId);
            // Optional: Reload wishlist
            setTimeout(loadWishlistItems, 500);
        } else {
            //popup.error({ message: json.message });
        }
    } catch (error) {
        popup.error({ message: "Failed to move to cart." });
    }
}

async function removeWishlistItem(bookId) {
    const popup = new Notification();
    try {
        const response = await fetch(`RemoveWishlistItem?bookId=${bookId}`, {
            method: "DELETE"
        });
        const json = await response.json();

        if (json.status) {
            const item = document.getElementById(`wishlist-item-${bookId}`);
            if (item) {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                setTimeout(() => item.remove(), 300);
            }
            popup.success({ message: "Removed from wishlist." });
            loadWishlistItems(); // Reload wishlist
        } else {
            //popup.error({ message: json.message });
        }
    } catch (error) {
        popup.error({ message: "Network error." });
    }
}