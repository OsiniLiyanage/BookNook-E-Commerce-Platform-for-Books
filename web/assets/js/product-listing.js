async function loadProductData() {

    const popup = Notification();
    const response = await fetch("LoadProductData");
    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            //console.log(json);
            loadSelect("language", json.languageList, "name");
            loadSelect("publisher", json.publisherList, "name");
            loadSelect("genre", json.genreList, "name");

        } else {
            popup.error({
                message: "Something went wrong. Please try again later"
            });
            // document.getElementById("productMessage").innerHTML = ;
        }
    } else {
        popup.error({
            message: "Product loading failed. Please try again"
        });
        //.document.getElementById("productMessage").innerHTML = ;
    }

    function loadSelect(selectId, items, property) {
        const select = document.getElementById(selectId);
        items.forEach(item => {
            const option = document.createElement("option");
            option.value = item.id;
            option.innerHTML = item[property];
            select.appendChild(option);
        });
    }


}

async function saveProduct() {
    //const popup = new Notification();
    const popup = Notification();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const description = document.getElementById("description").value;
    const genreId = document.getElementById("genre").value;
    const publisherId = document.getElementById("publisher").value;
    const price = document.getElementById("price").value;
    const qty = document.getElementById("qty").value;
    const pages = document.getElementById("pages").value;
    const languageId = document.getElementById("language").value;
    const image1 = document.getElementById("img1").files[0];
    const image2 = document.getElementById("img2").files[0];

    const form = new FormData();
    form.append("title", title);
    form.append("author", author);
    form.append("description", description);
    form.append("genreId", genreId);
    form.append("publisherId", publisherId);
    form.append("price", price);
    form.append("qty", qty);
    form.append("pages", pages);
    form.append("languageId", languageId);
    form.append("image1", image1);
    form.append("image2", image2);

    const response = await fetch("SaveProduct", {
        method: "POST",
        body: form
    });

    if (response.ok) {
        const json = await response.json();
        if (json.status) {
            console.log(json);
            //document.getElementById("productMessage").className = "text-success";
            //document.getElementById("productMessage").innerHTML = json.message;
            popup.success({
                message: "New Book added successfully"
            });

            document.getElementById("title").value = "";
            document.getElementById("author").value = "";

            document.getElementById("description").value = "";
            document.getElementById("pages").value = "";
            document.getElementById("genre").value = 0;
            document.getElementById("publisher").value = 0;
            document.getElementById("language").value = 0;
            document.getElementById("price").value = "0.00";
            document.getElementById("qty").value = 1;
            document.getElementById("img1").value = "";
            document.getElementById("img2").value = "";

        } else {
            if (json.message === "Please sign in!") {
                window.location = "signIn.html";
            } else {
                //document.getElementById("productMessage").innerHTML = json.message;
                popup.error({
                    message: json.message
                });
            }
        }
    } else {
        //document.getElementById("productMessage").innerHTML = "bOOK LISTING failed. Please try again";
        popup.error({
            message: json.message
        });
    }



}


