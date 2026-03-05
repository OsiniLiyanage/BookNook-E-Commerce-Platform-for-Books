function loadHeader() {

const data = `<div class="header-top">

      <div class="container">

        <ul class="header-social-container">

          <li>
            <a href="#" class="social-link">
              <ion-icon name="logo-facebook"></ion-icon>
            </a>
          </li>

          <li>
            <a href="#" class="social-link">
              <ion-icon name="logo-twitter"></ion-icon>
            </a>
          </li>

          <li>
            <a href="#" class="social-link">
              <ion-icon name="logo-instagram"></ion-icon>
            </a>
          </li>

          <li>
            <a href="#" class="social-link">
              <ion-icon name="logo-linkedin"></ion-icon>
            </a>
          </li>
          <li>
            <a href="adminSignIn.html" class="social-link">
              ADMIN
            </a>
          </li>

        </ul>

        <div class="header-alert-news">
          <p>
            <b>Free Shipping</b>
            This Week Order Over - $55
          </p>
        </div>

        <div class="header-top-actions">
          <a href="signIn.html"><h4 class="fw-bold mt-1 banner-btn">Sign In</h4></a>
          <a href="#" onclick="signOut();" ><h4  class="fw-bold mt-1 banner-btn">Sign Out</h4></a>

          <!-- <select name="currency">

            <option value="usd">USD &dollar;</option>
            <option value="eur">EUR &euro;</option>

          </select> -->
<!-- 
          <select name="language">

            <option value="en-US">English</option>
            <option value="es-ES">Espa&ntilde;ol</option>
            <option value="fr">Fran&ccedil;ais</option>

          </select> -->

        </div>

      </div>

    </div>

    <div class="header-main">

      <div class="container">

        <a href="index.html" class="header-logo">
          <img src="./assets/images/index/logo.png" alt="Anon's logo" width="40" height="40">
          <span class="logo-text">BookNook</span>
        </a>

        <div class="header-search-container">

          <input type="search" id="searchInput" name="search" class="search-field" placeholder="Enter book name...">

          <button class="search-btn">
            <a href="search.html"><ion-icon name="search-outline"></ion-icon></a>
          </button>

        </div>

        <div class="header-user-actions">

          <button class="action-btn">
            <a href="my-account.html"><ion-icon name="person-outline"></ion-icon></a>
          </button>

          <button class="action-btn">
            <a href="wishlist.html"><ion-icon name="heart-outline"></ion-icon></a>
            <span class="count">0</span>
          </button>

          <button class="action-btn">
            <a href="cart.html"><ion-icon name="bag-handle-outline"></ion-icon></a>
            <span class="count">0</span>
          </button>

        </div>

      </div>

    </div>

 

    <div class="mobile-bottom-navigation">

      <button class="action-btn" data-mobile-menu-open-btn>
        <a href="my-account.html"><ion-icon name="person-outline"></ion-icon></a>
      </button>

      <button class="action-btn">
        <a href="cart.html"><ion-icon name="bag-handle-outline"></ion-icon></a>

        <span class="count">0</span>
      </button>

      <button class="action-btn">
        <a href="index.html"><ion-icon name="home-outline"></ion-icon></a>
      </button>

      <button class="action-btn">
        <a href="wishlist.html"><ion-icon name="heart-outline"></ion-icon></a>

        <span class="count">0</span>
      </button>

      

    </div>

    <nav class="mobile-navigation-menu  has-scrollbar" data-mobile-menu>

      <div class="menu-top">
        <h2 class="menu-title">Menu</h2>

        <button class="menu-close-btn" data-mobile-menu-close-btn>
          <ion-icon name="close-outline"></ion-icon>
        </button>
      </div>

      <ul class="mobile-menu-category-list">

        <li class="menu-category">
          <a href="#" class="menu-title">Home</a>
        </li>

        <li class="menu-category">

          <button class="accordion-menu" data-accordion-btn>
            <p class="menu-title">Men's</p>

            <div>
              <ion-icon name="add-outline" class="add-icon"></ion-icon>
              <ion-icon name="remove-outline" class="remove-icon"></ion-icon>
            </div>
          </button>

          <ul class="submenu-category-list" data-accordion>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Shirt</a>
            </li>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Shorts & Jeans</a>
            </li>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Safety Shoes</a>
            </li>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Wallet</a>
            </li>

          </ul>

        </li>

        <li class="menu-category">

          <button class="accordion-menu" data-accordion-btn>
            <p class="menu-title">Women's</p>

            <div>
              <ion-icon name="add-outline" class="add-icon"></ion-icon>
              <ion-icon name="remove-outline" class="remove-icon"></ion-icon>
            </div>
          </button>

          <ul class="submenu-category-list" data-accordion>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Dress & Frock</a>
            </li>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Earrings</a>
            </li>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Necklace</a>
            </li>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Makeup Kit</a>
            </li>

          </ul>

        </li>

        <li class="menu-category">

          <button class="accordion-menu" data-accordion-btn>
            <p class="menu-title">Jewelry</p>

            <div>
              <ion-icon name="add-outline" class="add-icon"></ion-icon>
              <ion-icon name="remove-outline" class="remove-icon"></ion-icon>
            </div>
          </button>

          <ul class="submenu-category-list" data-accordion>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Earrings</a>
            </li>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Couple Rings</a>
            </li>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Necklace</a>
            </li>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Bracelets</a>
            </li>

          </ul>

        </li>

        <li class="menu-category">

          <button class="accordion-menu" data-accordion-btn>
            <p class="menu-title">Perfume</p>

            <div>
              <ion-icon name="add-outline" class="add-icon"></ion-icon>
              <ion-icon name="remove-outline" class="remove-icon"></ion-icon>
            </div>
          </button>

          <ul class="submenu-category-list" data-accordion>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Clothes Perfume</a>
            </li>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Deodorant</a>
            </li>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Flower Fragrance</a>
            </li>

            <li class="submenu-category">
              <a href="#" class="submenu-title">Air Freshener</a>
            </li>

          </ul>

        </li>

        <li class="menu-category">
          <a href="#" class="menu-title">Blog</a>
        </li>

        <li class="menu-category">
          <a href="#" class="menu-title">Hot Offers</a>
        </li>

      </ul>

      <div class="menu-bottom">

        <ul class="menu-category-list">

          <li class="menu-category">

            <button class="accordion-menu" data-accordion-btn>
              <p class="menu-title">Language</p>

              <ion-icon name="caret-back-outline" class="caret-back"></ion-icon>
            </button>

            <ul class="submenu-category-list" data-accordion>

              <li class="submenu-category">
                <a href="#" class="submenu-title">English</a>
              </li>

              <li class="submenu-category">
                <a href="#" class="submenu-title">Espa&ntilde;ol</a>
              </li>

              <li class="submenu-category">
                <a href="#" class="submenu-title">Fren&ccedil;h</a>
              </li>

            </ul>

          </li>

          <li class="menu-category">
            <button class="accordion-menu" data-accordion-btn>
              <p class="menu-title">Currency</p>
              <ion-icon name="caret-back-outline" class="caret-back"></ion-icon>
            </button>

            <ul class="submenu-category-list" data-accordion>
              <li class="submenu-category">
                <a href="#" class="submenu-title">USD &dollar;</a>
              </li>

              <li class="submenu-category">
                <a href="#" class="submenu-title">EUR &euro;</a>
              </li>
            </ul>
          </li>

        </ul>

        <ul class="menu-social-container">

          <li>
            <a href="#" class="social-link">
              <ion-icon name="logo-facebook"></ion-icon>
            </a>
          </li>

          <li>
            <a href="#" class="social-link">
              <ion-icon name="logo-twitter"></ion-icon>
            </a>
          </li>

          <li>
            <a href="#" class="social-link">
              <ion-icon name="logo-instagram"></ion-icon>
            </a>
          </li>

          <li>
            <a href="#" class="social-link">
              <ion-icon name="logo-linkedin"></ion-icon>
            </a>
          </li>

        </ul>

      </div>

    </nav>

  </header>`;
        document.querySelector("header").innerHTML = data;
}

function loadFooter(){
const data = `<div class="footer-category">
    <div class="container">
        <h2 class="footer-category-title">Book Categories</h2>

        <div class="footer-category-box">
            <h3 class="category-box-title">Genres :</h3>
            <a href="search.html?genre=fiction" class="footer-category-link">Fiction</a>
            <a href="search.html?genre=non-fiction" class="footer-category-link">Non-Fiction</a>
            <a href="search.html?genre=mystery" class="footer-category-link">Mystery</a>
            <a href="search.html?genre=romance" class="footer-category-link">Romance</a>
            <a href="search.html?genre=science-fiction" class="footer-category-link">Science Fiction</a>
            <a href="search.html?genre=horror" class="footer-category-link">Horror</a>
            <a href="search.html?genre=thriller" class="footer-category-link">Thriller</a>
            <a href="search.html?genre=biography" class="footer-category-link">Biography</a>
        </div>

        <div class="footer-category-box">
            <h3 class="category-box-title">Languages :</h3>
            <a href="search.html?language=english" class="footer-category-link">English</a>
            <a href="search.html?language=sinhala" class="footer-category-link">Sinhala</a>
            <a href="search.html?language=tamil" class="footer-category-link">Tamil</a>
            <a href="search.html?language=hindi" class="footer-category-link">Hindi</a>
            <a href="search.html?language=french" class="footer-category-link">French</a>
            <a href="search.html?language=spanish" class="footer-category-link">Spanish</a>
            <a href="search.html?language=arabic" class="footer-category-link">Arabic</a>
            <a href="search.html?language=chinese" class="footer-category-link">Chinese</a>
        </div>

        <div class="footer-category-box">
            <h3 class="category-box-title">Authors :</h3>
            <a href="search.html?author=stephen-king" class="footer-category-link">Stephen King</a>
            <a href="search.html?author=j-k-rowling" class="footer-category-link">J.K. Rowling</a>
            <a href="search.html?author=agatha-christie" class="footer-category-link">Agatha Christie</a>
            <a href="search.html?author=leo-tolstoy" class="footer-category-link">Leo Tolstoy</a>
            <a href="search.html?author=harper-lee" class="footer-category-link">Harper Lee</a>
            <a href="search.html?author=george-orwell" class="footer-category-link">George Orwell</a>
            <a href="search.html?author=mark-twain" class="footer-category-link">Mark Twain</a>
            <a href="search.html?author=chuck-palahniuk" class="footer-category-link">Chuck Palahniuk</a>
        </div>

        <div class="footer-category-box">
            <h3 class="category-box-title">Publishers :</h3>
            <a href="search.html?publisher=penguin-books" class="footer-category-link">Penguin Books</a>
            <a href="search.html?publisher=random-house" class="footer-category-link">Random House</a>
            <a href="search.html?publisher=simon-schuster" class="footer-category-link">Simon & Schuster</a>
            <a href="search.html?publisher=harpercollins" class="footer-category-link">HarperCollins</a>
            <a href="search.html?publisher=macmillan" class="footer-category-link">Macmillan</a>
            <a href="search.html?publisher=springer" class="footer-category-link">Springer</a>
            <a href="search.html?publisher=oreilly" class="footer-category-link">O'Reilly Media</a>
            <a href="search.html?publisher=cambridge-university-press" class="footer-category-link">Cambridge UP</a>
        </div>
    </div>
</div>

<div class="footer-nav">
    <div class="container">
        <ul class="footer-nav-list">
            <li class="footer-nav-item">
                <h2 class="nav-title">Popular</h2>
            </li>
            <li class="footer-nav-item">
                <a href="search.html?genre=bestsellers" class="footer-nav-link">Bestsellers</a>
            </li>
            <li class="footer-nav-item">
                <a href="search.html?genre=new-releases" class="footer-nav-link">New Releases</a>
            </li>
            <li class="footer-nav-item">
                <a href="search.html?genre=on-sale" class="footer-nav-link">On Sale</a>
            </li>
            <li class="footer-nav-item">
                <a href="search.html?sort=price" class="footer-nav-link">Low Price Books</a>
            </li>
            <li class="footer-nav-item">
                <a href="search.html?sort=pages" class="footer-nav-link">Long Reads</a>
            </li>
        </ul>

        <ul class="footer-nav-list">
            <li class="footer-nav-item">
                <h2 class="nav-title">Products</h2>
            </li>
            <li class="footer-nav-item">
                <a href="search.html?genre=award-winners" class="footer-nav-link">Award Winners</a>
            </li>
            <li class="footer-nav-item">
                <a href="search.html?genre=classics" class="footer-nav-link">Classics</a>
            </li>
            <li class="footer-nav-item">
                <a href="search.html?genre=children-books" class="footer-nav-link">Children's Books</a>
            </li>
            <li class="footer-nav-item">
                <a href="search.html?genre=educational" class="footer-nav-link">Educational</a>
            </li>
            <li class="footer-nav-item">
                <a href="search.html?genre=local-authors" class="footer-nav-link">Local Authors</a>
            </li>
        </ul>

        <ul class="footer-nav-list">
            <li class="footer-nav-item">
                <h2 class="nav-title">Our Company</h2>
            </li>
            <li class="footer-nav-item">
                <a href="about.html" class="footer-nav-link">About Us</a>
            </li>
            <li class="footer-nav-item">
                <a href="contact.html" class="footer-nav-link">Contact Us</a>
            </li>
            <li class="footer-nav-item">
                <a href="privacy.html" class="footer-nav-link">Privacy Policy</a>
            </li>
            <li class="footer-nav-item">
                <a href="terms.html" class="footer-nav-link">Terms & Conditions</a>
            </li>
            <li class="footer-nav-item">
                <a href="shipping.html" class="footer-nav-link">Shipping Info</a>
            </li>
        </ul>

        <ul class="footer-nav-list">
            <li class="footer-nav-item">
                <h2 class="nav-title">Support</h2>
            </li>
            <li class="footer-nav-item">
                <a href="faq.html" class="footer-nav-link">FAQs</a>
            </li>
            <li class="footer-nav-item">
                <a href="returns.html" class="footer-nav-link">Returns</a>
            </li>
            <li class="footer-nav-item">
                <a href="help.html" class="footer-nav-link">Help Center</a>
            </li>
            <li class="footer-nav-item">
                <a href="track.html" class="footer-nav-link">Track Order</a>
            </li>
            <li class="footer-nav-item">
                <a href="sitemap.html" class="footer-nav-link">Sitemap</a>
            </li>
        </ul>

        <ul class="footer-nav-list">
            <li class="footer-nav-item">
                <h2 class="nav-title">Contact</h2>
            </li>
            <li class="footer-nav-item flex">
                <div class="icon-box">
                    <ion-icon name="location-outline"></ion-icon>
                </div>
                <address class="content">
                    123 Book Lane, Colombo 07,<br>
                    Sri Lanka
                </address>
            </li>
            <li class="footer-nav-item flex">
                <div class="icon-box">
                    <ion-icon name="call-outline"></ion-icon>
                </div>
                <a href="tel:+94112345678" class="footer-nav-link">+94 11 234 5678</a>
            </li>
            <li class="footer-nav-item flex">
                <div class="icon-box">
                    <ion-icon name="mail-outline"></ion-icon>
                </div>
                <a href="mailto:help@booknook.lk" class="footer-nav-link">help@booknook.lk</a>
            </li>
        </ul>

        <ul class="footer-nav-list">
            <li class="footer-nav-item">
                <h2 class="nav-title">Follow Us</h2>
            </li>
            <li>
                <ul class="social-link">
                    <li class="footer-nav-item">
                        <a href="https://facebook.com/booknook.lk" class="footer-nav-link" target="_blank">
                            <ion-icon name="logo-facebook"></ion-icon>
                        </a>
                    </li>
                    <li class="footer-nav-item">
                        <a href="https://twitter.com/booknook_lk" class="footer-nav-link" target="_blank">
                            <ion-icon name="logo-twitter"></ion-icon>
                        </a>
                    </li>
                    <li class="footer-nav-item">
                        <a href="https://instagram.com/booknook.lk" class="footer-nav-link" target="_blank">
                            <ion-icon name="logo-instagram"></ion-icon>
                        </a>
                    </li>
                    <li class="footer-nav-item">
                        <a href="https://linkedin.com/company/booknook-lk" class="footer-nav-link" target="_blank">
                            <ion-icon name="logo-linkedin"></ion-icon>
                        </a>
                    </li>
                </ul>
            </li>
        </ul>
    </div>
</div>

<div class="footer-bottom">
    <div class="container">
        <img src="./assets/images/payment.png" alt="payment method" class="payment-img">
        <p class="copyright">
            &copy; <a href="index.html">BookNook</a> – Your Favorite Books, One Click Away. All rights reserved.
        </p>
    </div>
</div>`;
        document.querySelector("footer").innerHTML = data;
}

loadHeader();
        loadFooter();





