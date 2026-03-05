// Initialize PayHere
//var payhere = new PayHere();

payhere.onCompleted = function onCompleted(orderId) {
    const popup = new Notification();
    popup.success({
        message: "Payment completed. OrderID:" + orderId
    });
};

// Payment window closed
payhere.onDismissed = function onDismissed() {
    // Note: Prompt user to pay again or show an error page
    console.log("Payment dismissed");
};

// Error occurred
payhere.onError = function onError(error) {
    // Note: show an error page
    console.log("Error:" + error);
};

/**
 * Load checkout data on page load
 * Fetches user address, cities, cart items, and delivery types
 */
async function loadCheckoutData() {
    const popup = new Notification();
    try {
        const response = await fetch("LoadCheckOutData");
        if (response.ok) {
            const json = await response.json();
            if (json.status) {
                console.log(json);
                const userAddress = json.userAddress;
                const cityList = json.cityList;
                const cartItems = json.cartList;
                const deliveryTypes = json.deliveryTypes;

                // Populate city dropdown
                const citySelect = document.getElementById("city-select");
                cityList.forEach(city => {
                    const option = document.createElement("option");
                    option.value = city.id;
                    option.textContent = city.name;
                    citySelect.appendChild(option);
                });

                // Handle "Same as current address" checkbox
                const sameAddressCheckbox = document.getElementById("sameAddress");
                sameAddressCheckbox.addEventListener("change", function () {
                    const firstNameInput = document.getElementById("firstName");
                    const lastNameInput = document.getElementById("lastName");
                    const address1Input = document.getElementById("address1");
                    const address2Input = document.getElementById("address2");
                    const postalCodeInput = document.getElementById("postalCode");
                    const phoneInput = document.getElementById("phone");

                    if (sameAddressCheckbox.checked) {
                        firstNameInput.value = userAddress.user.first_name;
                        lastNameInput.value = userAddress.user.last_name;
                        citySelect.value = userAddress.city.id;
                        citySelect.disabled = true;
                        citySelect.dispatchEvent(new Event("change"));
                        address1Input.value = userAddress.lineOne;
                        address2Input.value = userAddress.lineTwo;
                        postalCodeInput.value = userAddress.postalCode;
                        phoneInput.value = userAddress.user.mobile;
                    } else {
                        firstNameInput.value = "";
                        lastNameInput.value = "";
                        citySelect.value = "";
                        citySelect.disabled = false;
                        citySelect.dispatchEvent(new Event("change"));
                        address1Input.value = "";
                        address2Input.value = "";
                        postalCodeInput.value = "";
                        phoneInput.value = "";
                    }
                });

                // Render cart items in order summary
                const tbody = document.getElementById("st-tbody");
                let subtotal = 0;
                let itemCount = 0;

                cartItems.forEach(item => {
                    const tr = document.createElement("tr");

                    tr.innerHTML = `
                        <td>${item.book.title}</td>
                        <td>${item.qty}</td>
                        <td>Rs. ${new Intl.NumberFormat("en-US", {
                        minimumFractionDigits: 2
                    }).format(item.book.price * item.qty)}</td>
                    `;

                    tbody.appendChild(tr);
                    subtotal += item.book.price * item.qty;
                    itemCount += item.qty;
                });

                // Update subtotal
                document.getElementById("st-product-total-amount").textContent =
                        new Intl.NumberFormat("en-US", {minimumFractionDigits: 2}).format(subtotal);

                // Handle shipping cost calculation on city change
                citySelect.addEventListener("change", function () {
                    const selectedCity = citySelect.options[citySelect.selectedIndex].text;
                    let shippingRate = selectedCity === "Colombo"
                            ? deliveryTypes[0].price  // In Colombo
                            : deliveryTypes[1].price; // Outside Colombo

                    const shippingCost = itemCount * shippingRate;
                    const totalAmount = subtotal + shippingCost;

                    document.getElementById("st-product-shipping-charges").textContent =
                            new Intl.NumberFormat("en-US", {minimumFractionDigits: 2}).format(shippingCost);

                    document.getElementById("st-order-total-amount").textContent =
                            new Intl.NumberFormat("en-US", {minimumFractionDigits: 2}).format(totalAmount);
                });

                // Trigger initial shipping calculation
                if (citySelect.value)
                    citySelect.dispatchEvent(new Event("change"));

            } else {
                if (json.message === "empty-cart") {
                    popup.error({message: "Your cart is empty. Please add some books."});
                    setTimeout(() => window.location.href = "index.html", 1500);
                } else {
                    popup.error({message: json.message});
                }
            }
        } else if (response.status === 401) {
            window.location.href = "signIn.html";
        } else {
            popup.error({message: "Failed to load checkout data. Please try again."});
        }
    } catch (error) {
        console.error("Error loading checkout data:", error);
        popup.error({message: "An unexpected error occurred."});
    }
}

/**
 * Process checkout and initiate PayHere payment
 */
async function processCheckout() {
    const sameAddress = document.getElementById("sameAddress").checked; //checkbox
    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const citySelect = document.getElementById("city-select").value;
    const address1 = document.getElementById("address1").value;
    const address2 = document.getElementById("address2").value;
    const postalCode = document.getElementById("postalCode").value;
    const phone = document.getElementById("phone").value;

    // Validate required fields
    if (!firstName || !lastName || !citySelect || !address1 || !postalCode || !phone) {
        const popup = new Notification();
        popup.warning({message: "Please fill in all required fields."});
        return;
    }

    const data = {
        isCurrentAddress: sameAddress,
        firstName: firstName,
        lastName: lastName,
        citySelect: citySelect,
        lineOne: address1,
        lineTwo: address2,
        postalCode: postalCode,
        mobile: phone
    };
    let dataJSON = JSON.stringify(data);


    const response = await fetch("CheckOut", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: dataJSON
    });

    const popup = new Notification();
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            // Start PayHere payment
            console.log(json);

            payhere.startPayment(json.payhereJson);
        } else {
            popup.error({message: json.message});
        }
    } else {
        popup.error({message: "Something went wrong. Please try again!"});
    }

}