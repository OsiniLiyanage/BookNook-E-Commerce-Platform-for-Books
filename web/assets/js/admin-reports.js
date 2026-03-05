function loadReports() {
    //console.log("load reports");
    loadTopBooksChart();
    loadUserReport();
    loadBookReport();
    loadAuthorReport();
    loadOrderHistoryReport();
}

async function loadUserReport() {
    const popup = new Notification();
    const response = await fetch("AdminLoadUsers");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            //console.log(json);

            // Clear existing rows
            const tbody = document.querySelector("#printArea1 tbody");
            tbody.innerHTML = "";

            // Update user count
            document.getElementById("user-count").textContent = json.userCount;
            document.getElementById("user-total").textContent = json.userCount;

            // Populate the table
            json.userList.forEach(user => {
                const tableRow = `
                    <tr>
                        <td>${user.id}</td>
                        <td>${user.first_name}</td>
                        <td>${user.last_name}</td>
                        <td>${user.mobile}</td>
                        <td>${user.email}</td>
                        <td>${user.registration_date}</td>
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
            message: "Failed to load user report."
        });
    }
}

async function loadBookReport() {
    const popup = new Notification();
    
    
    const response = await fetch("AdminLoadActiveBooks");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            //console.log(json);

            // Clear existing rows
            const tbody = document.querySelector("#printArea2 tbody");

            tbody.innerHTML = "";

            let totalBooks = 0;

            // Update active book count
            document.getElementById("total-books").textContent = json.activeBookCount;

            // Populate table
            json.bookList.forEach(book => {

                totalBooks += book.qty;

                // Format price (assuming price is stored as double or cents)
                const formattedPrice = new Intl.NumberFormat("en-US", {
                    minimumFractionDigits: 2,
                    
                    
                }).format(book.price);

                // Format date
                const registeredDate = new Date(book.registration_date).toISOString().split('T')[0];
                const bookImage1Src = `book-images/${book.id}/image1.png`;
                const bookImage2Src = `book-images/${book.id}/image2.png`;
                const tableRow = `
                    <tr>
                        <td>${book.id}</td>
                        <td>
                            <img src="${bookImage1Src}" alt="${book.title}" class="img-fluid book-img" style="max-width: 100px; max-height: 100px;">
                        </td>
                        <td>
                            <img src="${bookImage2Src}" alt="${book.title}" class="img-fluid book-img" style="max-width: 100px; max-height: 100px;">
                        </td>
                        <td>${book.title}</td>
                        <td>${book.author.name}</td>
                        <td><span class="currency-symbol">Rs. </span><span>${formattedPrice}</span></td>
                        <td>${book.qty}</td>
                        <td>${book.genre.name}</td>
                        <td>${book.publisher.name}</td>
                        <td>${book.language.name}</td>
                        <td>${book.user.first_name} ${book.user.last_name}</td>
                        <td>${registeredDate}</td>
                    </tr>
                `;
                tbody.innerHTML += tableRow;
            });

            // Update summary stats 
            document.getElementById("total-books-count").textContent = totalBooks;

        } else {
            popup.error({
                message: json.message
            });
        }
    } else {
        popup.error({
            message: "Failed to load active book report."
        });
    }
}

async function loadAuthorReport() {
    const popup = new Notification();
    
//    const response = await fetch("AdminLoadAuthors", {
//        method: "POST",
//        body: ""
//    });
    const response = await fetch("AdminLoadAuthor");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            //console.log(json);

            const tbody = document.querySelector("#printArea3 tbody");
            tbody.innerHTML = ""; // Clear existing rows

            // Update total authors count (if you have such element)
             document.getElementById("total-authors").textContent = json.totalAuthors;
             document.getElementById("total-author").textContent = json.totalAuthors;

            json.authorList.forEach(author => {
                const tableRow = `
                    <tr>
                        <td>${author.id}</td>
                        <td>${author.name}</td>
                        <td>${author.bookCount}</td>
                        <td>${author.totalStock}</td>
                        <td>${author.genres || "N/A"}</td>
                        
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
            message: "Failed to load author report."
        });
    }
}

async function loadOrderHistoryReport() {
    const popup = new Notification();
    const response = await fetch("AdminLoadOrders");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            console.log(json);

            const tbody = document.querySelector("#printArea4 tbody");
            tbody.innerHTML = ""; // Clear existing rows

            // Update total orders count
            document.getElementById("total-orders").textContent = json.totalOrders;
            document.getElementById("total-order").textContent = json.totalOrders;

            json.orderList.forEach(order => {
                const formattedDate = new Date(order.orderDate).toLocaleDateString();
                const formattedAmount = new Intl.NumberFormat("en-US", {
                    
                }).format(order.totalAmount);

                const tableRow = `
                    <tr>
                        <td>${order.orderId}</td>
                        <td>${formattedDate}</td>
                        <td>${order.buyerEmail}</td>
                        <td><span class="currency-symbol">Rs. </span><span>${formattedAmount}</span></td>
                        
                    </tr>
                `;
                tbody.innerHTML += tableRow;
            });
console.log("work");
        } else {
            popup.error({
                message: json.message
            });
        }
    } else {
        popup.error({
            message: "Failed to load order history."
        });
    }
}


/**
 * Loads the "Top 5 Most Sold Books" bar chart.
 
 */
async function loadTopBooksChart() {
    const ctx = document.getElementById('dashboardChart')?.getContext('2d');
    if (!ctx) return; // Exit if canvas not found

    try {
        const response = await fetch("AdminLoadMostSoldBooks");
        if (!response.ok) throw new Error("Network response was not ok.");

        const json = await response.json();

        if (!json.status || !json.topBooks || json.topBooks.length === 0) {
            // No data
            ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
            ctx.font = "16px 'Poppins', sans-serif";
            ctx.fillStyle = "#666";
            ctx.textAlign = "center";
            ctx.fillText("No sales data available.", ctx.canvas.width / 2, ctx.canvas.height / 2);
            return;
        }

        // Extract data
        const labels = json.topBooks.map(b => b.title.length > 15 ? b.title.substring(0, 15) + "..." : b.title);
        const data = json.topBooks.map(b => b.totalQty);

        // Destroy previous chart if exists
        if (window.dashboardChart) {
            console.log("destroy");
           // window.dashboardChart.destroy();
        }

        // Create new chart
        window.dashboardChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Copies Sold',
                    data: data,
                    backgroundColor: 'rgba(75, 192, 192, 0.6)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: true },
                    title: {
                        display: true,
                        text: 'Top 5 Best-Selling Books'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Total Copies Sold'
                        },
                        ticks: {
                            precision: 0 // No decimals
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Book Title'
                        },
                        ticks: {
                            autoSkip: true,
                            maxRotation: 45,
                            minRotation: 45
                        }
                    }
                }
            }
        });

    } catch (error) {
        console.error("Error loading chart data:", error);
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        ctx.font = "16px 'Poppins', sans-serif";
        ctx.fillStyle = "#d9534f";
        ctx.textAlign = "center";
        ctx.fillText("Failed to load chart.", ctx.canvas.width / 2, ctx.canvas.height / 2);
    }
}





