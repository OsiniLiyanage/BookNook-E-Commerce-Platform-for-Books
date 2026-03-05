async function signUp() {

//    console.log("ok");
    const firstName = document.getElementById("firstName").value;
//const firstName = $("#firstName").val();
    const lastName = document.getElementById("lastName").value;
    const mobile = document.getElementById("mobile").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

  

//backend paththt yawann one.
//1.js object
    const user = {
        firstName: firstName,
        lastName: lastName,
        mobile: mobile,
        email: email,
        password: password
    };
//2.js to json object
    const userJson = JSON.stringify(user);

//3. dn tham backen paththt api hadagaththu json object aka yawanne fetch walin.

     const response = await fetch(//request aka yawl aye ana response aka allgannw.
            "SignUp", //requst aka yawan than web servlet aka
            {//key value pair yawn hama tham api me wage {} dala object hadann one.
                method: "POST",
                body: userJson,
                header: {//me key akat double codes damme - akk thiyen hind ake.
                    "Content-Type": "application/json"
                }
            }
    );



    if (response.ok) { //success
        const json = await response.json();
//        console.log(json);
        if (json.status) { //if true
            //rederect another page
            document.getElementById("message").className="text-success";
            document.getElementById("message").innerHTML = json.message;
            window.location = "verifyAccount.html";
        } else { //when status false
            //custom message
//            console.log("error");
//            console.log(json.message);
            document.getElementById("message").innerHTML = json.message;
        }

    } else {
        document.getElementById("message").innerHTML = "Registration failed.please try again.";

    }






}

