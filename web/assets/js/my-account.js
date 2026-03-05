function loadData() {

    getUserData();
    getCityData();
    getBookListing();
    getOrderHistory();

}

async function getUserData() {
    const response = await fetch("MyAccount");
    if (response.ok) {
        const json = await response.json();
        //console.log(json);
        document.getElementById("username").innerHTML = `Hello, ${json.firstName} ${json.lastName}`;
        document.getElementById("since").innerHTML = `BOOK NOOK Member Since ${json.since}`;
        document.getElementById("firstName").value = json.firstName;
        document.getElementById("lastName").value = json.lastName;
        document.getElementById("mobile").value = json.mobile;
        document.getElementById("currentPassword").value = json.password;

        if (json.hasOwnProperty("addressList") && json.addressList !== undefined) {
            let email;
            let lineOne;
            let lineTwo;
            let city;
            let postalCode;
            let cityId;
            const addressUL = document.getElementById("addressUL");
            json.addressList.forEach(address => {
                email = address.user.email;
                lineOne = address.lineOne;
                lineTwo = address.lineTwo;
                city = address.city.name;
                postalCode = address.postalCode;
                cityId = address.city.id;
                const line = document.createElement("li");
                line.innerHTML = lineOne + ",<br/>" +
                        lineTwo + ",<br/>" +
                        city + "<br/>" +
                        postalCode;
                addressUL.appendChild(line);
            });
            document.getElementById("addName").innerHTML = ` ${json.firstName} ${json.lastName}`;
            document.getElementById("addEmail").innerHTML = ` ${email}`;
            document.getElementById("contact").innerHTML = `${json.mobile} `;

            document.getElementById("lineOne").value = lineOne;
            document.getElementById("lineTwo").value = lineTwo;
            document.getElementById("postalCode").value = postalCode;
            document.getElementById("citySelect").value = parseInt(cityId);
        }
    }

}

async function getCityData() {
    const response = await fetch("CityData");
    if (response.ok) {
        const json = await response.json();
        const citySelect = document.getElementById("citySelect");
        json.forEach(city => {
            let option = document.createElement("option");
            option.innerHTML = city.name;
            option.value = city.id;
            citySelect.appendChild(option);
        });

    }
}


// Fetch and display user's book listings
async function getBookListing() {
    const popup = new Notification();
    const tbody = document.getElementById("productTableBody");
    tbody.innerHTML = ""; // Clear existing rows

    try {
        const response = await fetch("LoadBooksListingData");
        if (!response.ok)
            throw new Error("Network error");

        const json = await response.json();

        if (json.status) {
            //console.log("Books loaded:", json.bookList);

            const formatter = new Intl.NumberFormat("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

            json.bookList.forEach(book => {
                const priceFormatted = formatter.format(book.price);
                const dateFormatted = new Date(book.registration_date).toLocaleDateString("en-US", {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                });

                const statusBadgeClass = book.status.value === "Active"
                        ? "badge bg-success"
                        : "badge bg-warning";

                const tableRow = `
                    <tr>
                        <td>${book.id}</td>
                        <td>${book.title}</td>
                        <td>${book.author.name}</td>
                        <td>Rs. ${priceFormatted}</td>
                        <td>${book.genre.name}</td>
                        <td>${book.language.name}</td>
                        <td>${book.qty}</td>
                        <td>${dateFormatted}</td>
                        <td><span class="${statusBadgeClass}">${book.status.value}</span></td>
                        <td>
                            <button class="btn btn-sm btn-outline-primary mb-1" 
                                    onclick="window.location.href='single-product.html?id=${book.id}'">
                                View
                            </button>
                           <button class="btn btn-sm btn-outline-danger" 
                                   onclick="deleteBook(${book.id})">
                               Delete
                            </button>
                        </td>
                    </tr>
                `;
                tbody.innerHTML += tableRow;
            });

        } else {
            popup.error({message: json.message});
            // Optional: Show empty state
            tbody.innerHTML = `<tr><td colspan="10" class="text-center">No books listed yet.</td></tr>`;
        }

    } catch (error) {
        console.error("Error loading book listings:", error);
        popup.error({message: "Failed to load your book listings."});
        tbody.innerHTML = `<tr><td colspan="10" class="text-center">Failed to load data.</td></tr>`;
    }
}

//Delete book function 
async function deleteBook(bookId) {
    if (!confirm("Are you sure you want to delete this book? This action cannot be undone.")) {
        return;
    }

    const popup = new Notification();
    try {
        const response = await fetch("DeleteBooks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ bookId: bookId })
        });

        const json = await response.json();
        if (json.status) {
            popup.success({ message: json.message });
            //  reload the listing
            getBookListing(); // Re-fetch book list
        } else {
            popup.error({ message: json.message });
        }
    } catch (error) {
        console.error("Error deleting book:", error);
        popup.error({ message: "Failed to connect to server. Please try again." });
    }
}

// Fetch and display user's order history
async function getOrderHistory() {
    const popup = new Notification();
    const tbody = document.getElementById("orderTableBody");
    tbody.innerHTML = ""; // Clear existing rows

    try {
        const response = await fetch("LoadOrders");
        if (!response.ok) throw new Error("Network error");

        const json = await response.json();

        if (json.status) {
            //console.log("Orders loaded:", json.orderList);

            const formatter = new Intl.NumberFormat("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

            json.orderList.forEach(order => {
                const totalFormatted = formatter.format(order.total);
                const statusBadgeClass = order.status === "Delivered"
                    ? "badge bg-success"
                    : order.status === "Shipped"
                        ? "badge bg-primary"
                        : order.status === "Processing"
                            ? "badge bg-warning"
                            : "badge bg-secondary";

                const tableRow = `
                    <tr>
                        <td>${order.orderId}</td>
                        <td>${order.bookTitles}</td>
                        <td>${order.totalQty}</td>
                        <td>${order.orderDate}</td>
                        <td><span class="${statusBadgeClass}">${order.status}</span></td>
                        <td>Rs ${totalFormatted}</td>
                        <td>
                            <button class="btn btn-sm btn-outline-info"
                                    >
                                View
                            </button>
                        </td>
                    </tr>
                `;
                tbody.innerHTML += tableRow;
            });

        } else {
            // No orders
            tbody.innerHTML = `
                <tr>
                    <td colspan="7" class="text-center">You have no order history yet.</td>
                </tr>
            `;
        }

    } catch (error) {
        console.error("Error loading order history:", error);
        popup.error({ message: "Failed to load order history." });
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center">Failed to load order data.</td>
            </tr>
        `;
    }
}

// Optional: Handle "View" button click
// onclick="viewOrderDetails(${order.orderId})"
// 
//function viewOrderDetails(orderId) {
//    // You can redirect to order details page
//    window.location.href = `order-details.html?orderId=${orderId}`;
//}

async function saveChanges() {


    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const mobile = document.getElementById("mobile").value;
    const lineOne = document.getElementById("lineOne").value;
    const lineTwo = document.getElementById("lineTwo").value;
    const postalCode = document.getElementById("postalCode").value;
    const cityId = document.getElementById("citySelect").value;
    const currentPassword = document.getElementById("currentPassword").value;
    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const userDataObject = {
        firstName: firstName,
        lastName: lastName,
        mobile: mobile,
        lineOne: lineOne,
        lineTwo: lineTwo,
        postalCode: postalCode,
        cityId: cityId,
        currentPassword: currentPassword,
        newPassword: newPassword,
        confirmPassword: confirmPassword
    };

    const userDataJSON = JSON.stringify(userDataObject);

    const response = await fetch("MyAccount", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: userDataJSON
    });
    const popup = new Notification();
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            popup.success({
                message: json.message
            });
            getUserData();
            //document.getElementById("message").className = "text-success";
            //document.getElementById("message").innerHTML = json.message;

        } else {
            //document.getElementById("message").innerHTML = json.message;
            popup.error({
                message: json.message
            });
        }
    } else {
        //document.getElementById("message").innerHTML = "Profile details update failed!";
        popup.error({
            message: "Profile details update failed!"
        });
    }

}