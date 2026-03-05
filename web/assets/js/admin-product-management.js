async function registerGenre() {
    const genreName = document.getElementById("genreName").value.trim();
    if (!genreName) {
        new Notification().error({ message: "Genre name cannot be empty!" });
        return;
    }

    try {
        const response = await fetch("AdminSaveProductDetails", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                entityType: "Genre",
                name: genreName
            })
        });

        const json = await response.json();
        if (json.status) {
            new Notification().success({ message: json.message });
            document.getElementById("genreName").value = ""; // Clear input
        } else {
            new Notification().error({ message: json.message });
        }
    } catch (error) {
        new Notification().error({ message: "Registration failed. Please try again." });
        console.error(error);
    }
}

async function registerLanguage() {
    const languageName = document.getElementById("languageName").value.trim();
    if (!languageName) {
        new Notification().error({ message: "Language name cannot be empty!" });
        return;
    }

    try {
        const response = await fetch("AdminSaveProductDetails", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                entityType: "Language",
                name: languageName
            })
        });

        const json = await response.json();
        if (json.status) {
            new Notification().success({ message: json.message });
            document.getElementById("languageName").value = ""; // Clear input
        } else {
            new Notification().error({ message: json.message });
        }
    } catch (error) {
        new Notification().error({ message: "Registration failed. Please try again." });
        console.error(error);
    }
}

async function registerPublisher() {
    const publisherName = document.getElementById("publisherName").value.trim();
    if (!publisherName) {
        new Notification().error({ message: "Publisher name cannot be empty!" });
        return;
    }

    try {
        const response = await fetch("AdminSaveProductDetails", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                entityType: "Publisher",
                name: publisherName
            })
        });

        const json = await response.json();
        if (json.status) {
            new Notification().success({ message: json.message });
            document.getElementById("publisherName").value = ""; // Clear input
        } else {
            new Notification().error({ message: json.message });
        }
    } catch (error) {
        new Notification().error({ message: "Registration failed. Please try again." });
        console.error(error);
    }
}

async function registerCity() {
    const cityName = document.getElementById("cityName").value.trim();
    if (!cityName) {
        new Notification().error({ message: "City name cannot be empty!" });
        return;
    }

    try {
        const response = await fetch("AdminSaveProductDetails", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                entityType: "City",
                name: cityName
            })
        });

        const json = await response.json();
        if (json.status) {
            new Notification().success({ message: json.message });
            document.getElementById("cityName").value = ""; // Clear input
        } else {
            new Notification().error({ message: json.message });
        }
    } catch (error) {
        new Notification().error({ message: "Registration failed. Please try again." });
        console.error(error);
    }
}