async function signIn() {
    //console.log("hiinxa");

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const signIn = {

        email: email,
        password: password
    };

    const signInJson = JSON.stringify(signIn);

    const response = await fetch(//request aka yawl aye ana response aka allgannw.
            "AdminSignIn", //requst aka yawan than web servlet aka
            {//key value pair yawn hama tham api me wage {} dala object hadann one.
                method: "POST",
                body: signInJson,
                header: {//me key akat double codes damme - akk thiyen hind ake.
                    "Content-Type": "application/json"
                }
            }
    );

    const popup = new Notification();
    if (response.ok) { //success
        const json = await response.json();
        console.log(json);
        if (json.status) { //if true
            console.log("went dashboard");
            window.location = "adminDashboard.html";

        } else { //when status false
            popup.error({
                message: json.message
            });
            //document.getElementById("message").innerHTML = json.message;
        }

    } else {
        //document.getElementById("message").innerHTML = "Admin Signin failed.please try again.";
        popup.error({
            message: "Admin Signin failed.please try again."
        });
    }


}


