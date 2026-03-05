async function signIn() {

//    console.log("Sign In function called");

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    

    const signIn = {

        email: email,
        password: password
    };

    const signInJson = JSON.stringify(signIn);

    const response = await fetch(//request aka yawl aye ana response aka allgannw.
            "SignIn", //requst aka yawan than web servlet aka
            {//key value pair yawn hama tham api me wage {} dala object hadann one.
                method: "POST",
                body: signInJson,
                header: {//me key akat double codes damme - akk thiyen hind ake.
                    "Content-Type": "application/json"
                }
            }
    );

    if (response.ok) { //success
        const json = await response.json();
       //console.log(json);
        if (json.status) { //if true
            //rederect another page


            if (json.message === "1") { //not verify one
                window.location = "verifyAccount.html";

            } else { //json.message=="2" //verfy person
              
                window.location = "index.html";

            }

        } else { //when status false
            //custom message
//            console.log(json.message);
            document.getElementById("message").innerHTML = json.message;
        }

    } else {
        document.getElementById("message").innerHTML = "Signin failed.please try again.";

    }


}



