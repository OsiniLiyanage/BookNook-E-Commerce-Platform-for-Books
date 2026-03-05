function indexOnloadFunctions() {
    checkSessionCart();
    loadProductData();
}

async function checkSessionCart() {
    const popup = new Notification();
    const response = await fetch("CheckSessionCart");
    if (!response.ok) {
        popup.error({message: "Something went wrong! Try again shortly"});
    }
}

async function loadProductData() {
    const popup = new Notification();
    const response = await fetch("LoadHomeData");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            //console.log(json);
            loadGenres(json);
            loadAuthors(json);
            loadSideBarLanguages(json);
            loadNewBooks(json);
            loadNavigationMenu(json);
            loadProductSections(json);
            // loadNewArrivals(json);
        } else {
            popup.error({message: "Something went wrong! Try again shortly"});
        }
    } else {
        popup.error({message: "Something went wrong! Try again shortly"});
    }
}

function loadGenres(json) {
    const genreList = json.genreList;
    const categoryContainer = document.querySelector(".category-item-container");
    categoryContainer.innerHTML = "";

    genreList.forEach((genre) => {
        const genreItem = `
            <div class="category-item">
                <div class="category-img-box">
                    <a href="search.html?genre=${encodeURIComponent(genre.name)}"><img src="./assets/images/genres.png" alt="${genre.name}" width="30"></a>
                </div>
                <div class="category-content-box">
                    <div class="category-content-flex">
                        <h3 class="category-item-title">${genre.name}</h3>
                        
                    </div>
                    <a href="search.html?genre=${encodeURIComponent(genre.name)}" class="category-btn">Show all</a>
                </div>
            </div>
        `;
        categoryContainer.insertAdjacentHTML('beforeend', genreItem);
    });
}

function loadAuthors(json) {
    const authorList = json.authorList; // Extract the author list from the JSON response
    const showcaseContainer = document.querySelector(".showcase-container");

    // Clear existing content (if any)
    showcaseContainer.innerHTML = "";

    // Iterate over each author and generate HTML
    authorList.forEach((author) => {
        const authorItem = `
            <div class="showcase">
                <a href="search.html?author=${encodeURIComponent(author.name)}" class="showcase-img-box">
                    <img src="./assets/images/icons/user.png" alt="${author.name}" width="75" height="75" class="showcase-img">
                </a>
                <div class="showcase-content">
                    <a href="search.html?author=${encodeURIComponent(author.name)}">
                        <h4 class="showcase-title">${author.name}</h4>
                    </a>
                    <div class="showcase-rating">
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                        <ion-icon name="star"></ion-icon>
                    </div>
                </div>
            </div>
        `;

        // Append the generated HTML to the container
        showcaseContainer.insertAdjacentHTML('beforeend', authorItem);
    });
}

function loadNewBooks(json) {
    const newBooksContainer = document.getElementById("new-books-container");
    newBooksContainer.innerHTML = "";

    json.productList.forEach(book => {
        const bookCard = `
            <div class="showcase" id="bookcard">
                <div class="showcase-banner" >
                    <a href="single-product.html?id=${book.id}" id="similer-product-a1">
                        <img id="similer-product-image1" src="book-images\\${book.id}\\image1.png" alt="${book.title}" width="300" class="product-img default">
                        <img id="similer-product-image2" src="book-images\\${book.id}\\image2.png" alt="${book.title}" width="300" class="product-img hover">
                    </a>
                    <p class="showcase-badge">15%</p>
                    <div class="showcase-actions">
                        <button class="btn-action" onclick="addToWishlist(${book.id});" id="simler-product-add-to-wishlist">
                            <ion-icon name="heart-outline"></ion-icon>
                        </button>
                        <button class="btn-action">
                            <a href="single-product.html?id=${book.id}" id="similer-product-a2">
                                <ion-icon name="eye-outline"></ion-icon>
                            </a>
                        </button>
                        <button class="btn-action" onclick="addToCart(${book.id},1);" id="simler-product-add-to-cart">
                            
                                <ion-icon name="bag-add-outline"></ion-icon>
                            
                        </button>
                    </div>
                </div>
                <div class="showcase-content mt-3">
                    <a href="single-product.html?id=${book.id}" class="showcase-category"><h3 id="title">${book.title}</h3></a>
                    <a href="single-product.html?id=${book.id}">
                        <h3 class="showcase-title" id="author">${book.author.name}</h3>
                    </a>
                    <a href="single-product.html?id=${book.id}">
                        <h3 class="showcase-title" id="genre">${book.genre.name}</h3>
                    </a>
                    <div class="price-box">
                        <p id="price" class="price">Rs.${book.price.toFixed(2)}</p>
                    </div>
                </div>
            </div>
        `;

        newBooksContainer.innerHTML += bookCard;
    });
}



function loadProductSections(json) {
    const productList = json.productList || [];

    // Sort by popularity (simulate bestsellers by higher quantity sold)
    //"Make a copy of all books, sort them by quantity sold (most first), and take only the top 8." 
    const bestsellers = [...productList] //spread operator.its a copy of productList array.original aka wasn karann one nathi nisa
        .sort((a, b) => b.qty - a.qty) //a,bare comares books. a=low and b= high so higher qty to lower
        .slice(0, 6); //takes only the first 8 books from the sorted list.

    // Low price books (under Rs. 500)
    const lowPriceBooks = productList
        .filter(book => book.price < 3000)// keeps only books under Rs. 3000
        .sort((a, b) => a.price - b.price)//sorts from lowest to highest price
        .slice(0, 6);//takes top 8 cheapest

    // Long reads (most pages)
    const longReads = [...productList]
        .sort((a, b) => b.num_pages - a.num_pages)
        .slice(0, 6);

   

    // Render each section
    renderBookSection("bestsellers-container", bestsellers);
    renderBookSection("low-price-container", lowPriceBooks);
    renderBookSection("long-reads-container", longReads);
    
}

// Helper: Render books into a container
function renderBookSection(containerId, books) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = ""; // Clear

    // Split into groups of 4 for two-row layout
    for (let i = 0; i < books.length; i += 4) {
        const group = books.slice(i, i + 4);
        const showcaseGroup = document.createElement("div");
        showcaseGroup.className = "showcase-container";

        group.forEach(book => {
            const bookCard = `
                <div class="showcase">
                    <a href="single-product.html?id=${book.id}" class="showcase-img-box">
                        <img src="book-images/${book.id}/image1.png" alt="${book.title}" class="showcase-img" width="70">
                    </a>
                    <div class="showcase-content">
                        <a href="single-product.html?id=${book.id}">
                            <h4 class="showcase-title">${book.title}</h4>
                        </a>
                        <a href="search.html?author=${encodeURIComponent(book.author.name)}" class="showcase-category">${book.author.name}</a>
                        <div class="price-box">
                            <p class="price">Rs.${book.price.toFixed(2)}</p>
                        </div>
                    </div>
                </div>
            `;
            showcaseGroup.insertAdjacentHTML("beforeend", bookCard);
        });

        container.appendChild(showcaseGroup);
    }
}


function loadSideBarLanguages(json) {
    const languageList = json.languageList;
    //const genreBookMap = json.genreBookMap;
    const sidebarContainer = document.querySelector(".sidebar-menu-category-list");
    sidebarContainer.innerHTML = "";

    languageList.forEach(language => {
        const languageId = language.id;
        //const books = genreBookMap[languageId] || [];
        let bookItems = "";

        const genreAccordion = `
            <li class="sidebar-menu-category">
                <button class="sidebar-accordion-menu" data-accordion-btn aria-expanded="false">
                    <div class="menu-title-flex">
                        <a href="search.html?language=${encodeURIComponent(language.name)}"><img src="./assets/images/languages.png" alt="${language.name}" width="20" height="20" class="menu-title-img"></a>
                        <a href="search.html?language=${encodeURIComponent(language.name)}"><p class="menu-title">${language.name}</p></a>
                    </div>
                    
                </button>
                <ul class="sidebar-submenu-category-list" data-accordion>
                    ${bookItems}
                </ul>
            </li>
        `;
        sidebarContainer.insertAdjacentHTML('beforeend', genreAccordion);
    });

    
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

function loadNavigationMenu(json) {
    // 1. Load Genres
    const genreDropdown = document.querySelector(".menu-category:nth-child(3) .dropdown-list");
    if (genreDropdown && json.genreList) {
        genreDropdown.innerHTML = "";
        json.genreList.forEach(genre => {
            const item = document.createElement("li");
            item.className = "dropdown-item";
            item.innerHTML = `
                <a href="search.html?genre=${encodeURIComponent(genre.name)}">${genre.name}</a>
            `;
            genreDropdown.appendChild(item);
        });
    }

    // 2. Load Authors
    const authorDropdown = document.querySelector(".menu-category:nth-child(4) .dropdown-list");
    if (authorDropdown && json.authorList) {
        authorDropdown.innerHTML = "";
        json.authorList.forEach(author => {
            const item = document.createElement("li");
            item.className = "dropdown-item";
            item.innerHTML = `
                <a href="search.html?author=${encodeURIComponent(author.name)}">${author.name}</a>
            `;
            authorDropdown.appendChild(item);
        });
    }

    // 3. Load Publishers
    const publisherDropdown = document.querySelector(".menu-category:nth-child(5) .dropdown-list");
    if (publisherDropdown && json.publisherList) {
        publisherDropdown.innerHTML = "";
        json.publisherList.forEach(publisher => {
            const item = document.createElement("li");
            item.className = "dropdown-item";
            item.innerHTML = `
                <a href="search.html?publisher=${encodeURIComponent(publisher.name)}">${publisher.name}</a>
            `;
            publisherDropdown.appendChild(item);
        });
    }

    // 4. Load Languages
    const languageDropdown = document.querySelector(".menu-category:nth-child(6) .dropdown-list");
    if (languageDropdown && json.languageList) {
        languageDropdown.innerHTML = "";
        json.languageList.forEach(language => {
            const item = document.createElement("li");
            item.className = "dropdown-item";
            item.innerHTML = `
                <a href="search.html?language=${encodeURIComponent(language.name)}">${language.name}</a>
            `;
            languageDropdown.appendChild(item);
        });
    }
}

