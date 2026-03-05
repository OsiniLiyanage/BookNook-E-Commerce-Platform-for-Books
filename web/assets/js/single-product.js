async function loadData() {
    const searchParams = new URLSearchParams(window.location.search);
    if (searchParams.has("id")) {
        const bookId = searchParams.get("id");
        console.log(bookId);
        const response = await fetch("LoadSingleProduct?id=" + bookId);
        if (response.ok) {
            const json = await response.json();
            if (json.status) {
                console.log(json);
                // Extract the book data
                const book = json.book;
                // Update books details
                document.getElementById("bookTitle").textContent = book.title;
                document.getElementById("author").textContent = `By ${book.author.name}`;
                document.getElementById("price").textContent = `Rs. ${book.price}.00`;
                document.getElementById("genre").textContent = book.genre.name;
                document.getElementById("pages").textContent = book.num_pages;

                document.getElementById("publisher").textContent = book.publisher.name;
                document.getElementById("language").textContent = book.language.name;
                document.getElementById("description").textContent = book.description;
                document.getElementById("date").textContent = book.registration_date;
                document.getElementById("available-qty").textContent = book.qty;

                // Image handling
                // Set up dynamic image paths
                const imagePaths = [];
                for (let i = 1; i <= 2; i++) { // 2 images per book
                    const imagePath = `./book-images/${bookId}/image${i}.png`;
                    imagePaths.push(imagePath);
                }

                // Initialize the current image index
                let currentImageIndex = 0;

                // Update the main image source
                document.getElementById("image1").src = imagePaths[currentImageIndex];

                // Update the toggleImage function to use dynamic image paths
                window.toggleImage = function (direction) {
                    currentImageIndex = (currentImageIndex + direction + imagePaths.length) % imagePaths.length;
                    document.getElementById("image1").src = imagePaths[currentImageIndex];
                };

                // Add-to-cart button
                const addToCartMain = document.getElementById("add-to-cart-main");
                addToCartMain.addEventListener(
                    "click", (e) => {
                        addToCart(book.id, document.getElementById("add-to-cart-qty").value);
                        e.preventDefault();
                    }
                );
        
        
                 // Add to Wishlist Button
            const addToWishlistMain = document.getElementById("add-to-wishlist-main");
            if (addToWishlistMain) {
                addToWishlistMain.addEventListener("click", (e) => {
                    addToWishlist(book.id);
                    e.preventDefault();
                });
            }

                // Similar Books Section
                let similer_product_main = document.getElementById("smiler-product-main");
                let productHtml = document.getElementById("similer-product-template"); // Use template ID
                similer_product_main.innerHTML = ""; // Clear existing content

                // Iterate over similar books
                json.similarBooks.forEach(item => {
                    let productCloneHtml = productHtml.cloneNode(true); // Clone the template

                    // Update dynamic content for each similar book
                    productCloneHtml.querySelector("#similer-product-a1").href = "single-product.html?id=" + item.id;
                    productCloneHtml.querySelector("#similer-product-a2").href = "single-product.html?id=" + item.id;
                    productCloneHtml.querySelector("#similer-product-image1").src = `./book-images/${item.id}/image1.png`;
                    productCloneHtml.querySelector("#similer-product-image2").src = `./book-images/${item.id}/image2.png`;
                    
                    productCloneHtml.querySelector("#simler-product-add-to-cart").addEventListener(
                            "click", (e) => {
                        addToCart(item.id, 1);
                        e.preventDefault();
                    });
                    
                   // Add to Wishlist (similar book)
                const wishlistBtn =  productCloneHtml.querySelector("#simler-product-add-to-wishlist");
                wishlistBtn.addEventListener("click", (e) => {
                    addToWishlist(item.id);
                    e.preventDefault();
                });
                    
                    productCloneHtml.querySelector("#title").textContent = item.title;
                    productCloneHtml.querySelector("#author").textContent = item.author.name;
                    productCloneHtml.querySelector("#genre").textContent = item.genre.name;
                    productCloneHtml.querySelector("#price").textContent = `Rs. ${new Intl.NumberFormat("en-US", { minimumFractionDigits: 2 }).format(item.price)}`;

                    // Append the cloned card to the container
                    similer_product_main.appendChild(productCloneHtml);
                });
            } else {
                console.log("error");
                //window.location = "index.html";
            }
        } else {
            // window.location = "index.html";
            console.log("error2");
        }
    }
}

async function addToCart(productId, qty) {
    const popup = new Notification();// link notification js in single-product.html
    const response = await fetch("AddToCart?prId=" + productId + "&qty=" + qty);
    if (response.ok) {
        const json = await response.json(); // await response.text();
        if (json.status) {
            popup.success({
                message: json.message
            });
        } else {
            popup.error({
                message: "Something went wrong. Try again"
            });

        }
    } else {
        popup.error({
            message: "Something went wrong. Try again"
        });
    }
}

async function addToWishlist(productId) {
    const popup = new Notification();

    try {
        const response = await fetch(`AddToWishlist?prId=${productId}`);
        
        if (!response.ok) {
            throw new Error("Network error");
        }

        const json = await response.json();

        if (json.status) {
            popup.success({
                message: json.message
            });
        } else {
            popup.error({
                message: json.message || "Failed to add to wishlist."
            });
        }
    } catch (error) {
        popup.error({
            message: "Something went wrong. Please try again."
        });
        console.error("Wishlist error:", error);
    }
}