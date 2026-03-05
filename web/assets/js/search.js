

// Helper function to get query parameters from the URL
function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Load dropdown data on page load
async function loadData() {
    const popup = new Notification();
    const response = await fetch("LoadData");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            console.log(json);
            loadSelect("author", json.authorList, "name");
            loadSelect("genre", json.genreList, "name");
            loadSelect("publisher", json.publisherList, "name");
            loadSelect("language", json.languageList, "name");
            //searchProduct(0); // Load first page after loading data
            //updateProductView(json);
        } else {
            popup.error({message: "Failed to load filter data."});
        }
    } else {
        popup.error({message: "Network error."});
    }
}

// Populate dropdowns
function loadSelect(selectId, items, property) {
    const select = document.getElementById(selectId);
    //select.innerHTML = "<option value=''>All</option>"; // Reset
    items.forEach(item => {
        const option = document.createElement("option");
        option.value = item[property]; // Send name, not ID
        option.textContent = item[property];
        select.appendChild(option);
    });


}
//
// Search function
async function searchProduct(firstResult) {
    const popup = new Notification();

    const authorName = document.getElementById("author").value || getQueryParam("author") || "";
    const genreName = document.getElementById("genre").value || getQueryParam("genre") || ""; // Use genre from URL if available
    const publisherName = document.getElementById("publisher").value || "";
    const languageName = document.getElementById("language").value || getQueryParam("language") || "";
    const minPrice = document.getElementById("minPrice").value || "";
    const maxPrice = document.getElementById("maxPrice").value || "";
    const minPage = document.getElementById("minPage").value || "";
    const maxPage = document.getElementById("maxPage").value || "";
    const sortValue = document.getElementById("st-sort").value;


    const data = {
        firstResult: firstResult,
        authorName: authorName,
        genreName: genreName,
        publisherName: publisherName,
        languageName: languageName,
        minPrice: minPrice ? parseFloat(minPrice) : 0,
        maxPrice: maxPrice ? parseFloat(maxPrice) : 999999,
        minPage: minPage ? parseInt(minPage) : 0,
        maxPage: maxPage ? parseInt(maxPage) : 9999,
        sortValue: sortValue
    };

    const response = await fetch("SearchProducts", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });

    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            //console.log(json);
            updateProductView(json);
            //popup.success({message: "Books loaded successfully!"});
        } else {
            popup.error({message: "Failed to load books."});
        }
    } else {
        popup.error({message: "Network error."});
    }
}

const st_product = document.getElementById("st-product"); // product card parent node
let st_pagination_button = document.getElementById("st-pagination-button");
let current_page = 0;
function updateProductView(json) {
    const product_container = document.getElementById("st-product-container");
    product_container.innerHTML = "";

    json.productList.forEach(product => {
        let st_product_clone = st_product.cloneNode(true); // enable child nodes cloning / allow child nodes

        // Update content
        st_product_clone.querySelector("#st-product-a-1").href = "single-product.html?id=" + product.id;
        st_product_clone.querySelector("#similer-product-image1").src = `book-images/${product.id}/image1.png`;
        st_product_clone.querySelector("#similer-product-image2").src = `book-images/${product.id}/image2.png`;
        st_product_clone.querySelector("#similer-product-a2").href = `single-product.html?id=${product.id}`;
        st_product_clone.querySelector("#st-product-add-to-cart").onclick = () => addToCart(product.id, 1);
        st_product_clone.querySelector("#product-add-to-wishlist").onclick = () => addToWishlist(product.id);;
        st_product_clone.querySelector("#title").textContent = product.title;
        st_product_clone.querySelector("#author").textContent = product.author?.name || 'Unknown';
        st_product_clone.querySelector("#genre").textContent = product.genre?.name || 'Unknown';
        st_product_clone.querySelector("#price").textContent = `Rs.${product.price.toFixed(2)}`;
        // Append the cloned template to the container
        //append child
        product_container.appendChild(st_product_clone);

    });

    let st_pagination_container = document.getElementById("st-pagination-container");
    st_pagination_container.innerHTML = "";
    let all_product_count = json.allProductCount;
    document.getElementById("all-item-count").innerHTML = all_product_count;
    let product_per_page = 8;
    let pages = Math.ceil(all_product_count / product_per_page); // round upper integer 

    //previous-button
    if (current_page !== 0) {
        let st_pagination_button_prev_clone = st_pagination_button.cloneNode(true);
        st_pagination_button_prev_clone.innerHTML = "Prev";
        st_pagination_button_prev_clone.addEventListener(
                "click", (e) => {
            current_page--;
            searchProduct(current_page * product_per_page);
            e.preventDefault();
        });
        st_pagination_container.appendChild(st_pagination_button_prev_clone);
    }


    // pagination-buttons
    for (let i = 0; i < pages; i++) {
        let st_pagination_button_clone = st_pagination_button.cloneNode(true);
        st_pagination_button_clone.innerHTML = i + 1;
        st_pagination_button_clone.addEventListener(
                "click", (e) => {
            current_page = i;
            searchProduct(i * product_per_page);
            e.preventDefault();
        });

        if (i === Number(current_page)) {
            st_pagination_button_clone.className = "axil-btn btn btn-primary btn-lg fw-bold ml--10";
        } else {
            st_pagination_button_clone.className = "axil-btn btn btn-outline-secondary btn-lg ml--10";
        }
        st_pagination_container.appendChild(st_pagination_button_clone);
    }

    // next-button
    if (current_page !== (pages - 1)) {
        let st_pagination_button_next_clone = st_pagination_button.cloneNode(true);
        st_pagination_button_next_clone.innerHTML = "Next";
        st_pagination_button_next_clone.addEventListener(
                "click", (e) => {
            current_page++;
            searchProduct(current_page * product_per_page);
            e.preventDefault();
        });
        st_pagination_container.appendChild(st_pagination_button_next_clone);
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

// Global to store full product list
let fullProductList = [];

// Call this after page loads
async function setupSearch() {
    const searchInput = document.getElementById("searchInput") || 
                        document.getElementById("headerSearch");

    if (!searchInput) return;

    // Load all products at once from backend
    try {
        const response = await fetch("LoadAllProducts");
        if (response.ok) {
            const json = await response.json();
            if (json.status && json.bookList) {
                fullProductList = json.bookList; // Store full list
                //console.log("Full product list loaded for search:", fullProductList.length);
            }
        }
    } catch (err) {
        console.error("Failed to load full product list for search");
        return;
    }

    // Listen for input
    searchInput.addEventListener("input", () => {
        const query = searchInput.value.trim().toLowerCase();

        if (query === "") {
            // If empty, reload last advanced search (first page)
            searchProduct(0);
            return;
        }

        // Filter from full list
        const filtered = [];
        for (let i = 0; i < fullProductList.length; i++) {
            const p = fullProductList[i];
            const title = p.title?.toLowerCase() || "";
            const author = p.author?.name?.toLowerCase() || "";
            if (title.includes(query) || author.includes(query)) {
                filtered.push(p);
            }
        }

        // Fake JSON response to reuse updateProductView()
        const fakeJson = {
            productList: filtered,
            allProductCount: filtered.length
        };

        // Reuse your existing update function
        updateProductView(fakeJson);
        document.getElementById("all-item-count").textContent = filtered.length;
    });
}

