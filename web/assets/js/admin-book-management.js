async function loadBookManagementTable() {
    const popup = new Notification();
    const response = await fetch("AdminLoadBooks");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            //console.log(json);
            const tbody = document.querySelector("#book-management tbody");
            tbody.innerHTML = ""; // Clear existing rows



            json.bookList.forEach(book => {


                // Format price: convert cents to rupees and format
                const formattedPrice = new Intl.NumberFormat("en-US", {
                    minimumFractionDigits: 2
                }).format(book.price); // assuming price is in cents

                // Create status badge with color
                let statusBadgeClass = book.status.value === "Active"
                        ? "badge bg-success"
                        : "badge bg-warning"; // Add more conditions if needed
                const bookImageSrc = `book-images/${book.id}/image1.png`;

                const tableRow = `
                                    <tr data-id="${book.id}">
                
                                        <td>${book.id}</td>
                                        <td>
                                            <img src="${bookImageSrc}" alt="${book.title}" class="img-fluid book-img" style="max-width: 100px; max-height: 100px;">
                                        </td>
                                        <td>${book.title}</td>
                                        <td>${book.author.name}</td>
                                        <td><span class="currency-symbol">Rs. </span><span>${formattedPrice}</span></td>
                                        <td>${book.qty}</td>
                                        <td>${book.genre.name}</td>
                                        <td>${book.publisher.name}</td>
                                        <td>${book.user.first_name} ${book.user.last_name}</td>
                                        <td>
                                            <span 
                                                class="${statusBadgeClass}" 
                                                data-status="${book.status.value}"
                                            >
                                                ${book.status.value}
                                            </span>
                                        </td>
                                    </tr>
                                `;
                tbody.innerHTML += tableRow;
            });



        } else {
            popup.error({
                message: json.message
            });
        }
    } else {
        popup.error({
            message: "Failed to load book management data."
        });
    }
}

//to update book status
async function toggleBookStatus(bookId) {
    const popup = new Notification();

    const statusElement = document.querySelector(`tr[data-id="${bookId}"] td span[data-status]`);
    if (!statusElement) {
        popup.error({message: "Book not found."});
        return;
    }

    const currentStatus = statusElement.dataset.status;

    // Determine new status
    let newStatusValue;
    if (currentStatus === "Active") {
        newStatusValue = "Pending";
    } else if (currentStatus === "Pending") {
        newStatusValue = "Active";
    } else {
        popup.error({message: "Invalid status."});
        return;
    }

    // Optimistically update UI
    statusElement.textContent = newStatusValue;
    statusElement.dataset.status = newStatusValue;
    statusElement.classList.remove("bg-success", "bg-warning");
    statusElement.classList.add(newStatusValue === "Active" ? "bg-success" : "bg-warning");

    // Send PUT request to backend
    try {
        const response = await fetch("AdminLoadBooks", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                bookId: parseInt(bookId),
                newStatus: newStatusValue
            })
        });

        const json = await response.json();

        if (!json.status) {
            popup.error({message: json.message});

            // Revert UI on failure
            statusElement.textContent = currentStatus;
            statusElement.dataset.status = currentStatus;
            statusElement.classList.remove("bg-success", "bg-warning");
            statusElement.classList.add(currentStatus === "Active" ? "bg-success" : "bg-warning");
        } else {
            popup.success({message: json.message}); // Optional: show success
        }
    } catch (error) {
        popup.error({message: "Failed to connect to server."});
        console.error(error);

        // Revert UI on network error
        statusElement.textContent = currentStatus;
        statusElement.dataset.status = currentStatus;
        statusElement.classList.remove("bg-success", "bg-warning");
        statusElement.classList.add(currentStatus === "Active" ? "bg-success" : "bg-warning");
    }
}

document.getElementById("change-status-btn").addEventListener("click", async () => {
    const bookIdInput = document.getElementById("book-id-input");
    const bookId = bookIdInput.value.trim();

    if (!bookId || isNaN(bookId)) {
        new Notification().error({message: "Please enter a valid Book ID."});
        return;
    }

    await toggleBookStatus(bookId);
    bookIdInput.value = ""; // Clear input
});

