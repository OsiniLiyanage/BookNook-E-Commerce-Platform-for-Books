async function verifyAccount() {

//    console.log("ok");

    const verificationCode = document.getElementById("verificationCode").value;

    const verification = {
        verificationCode: verificationCode

    };
    const verificationJson = JSON.stringify(verification);

    const response = await fetch(//request aka yawl aye ana response aka allgannw.
            "VerifyAccount", //requst aka yawan than web servlet aka
            {//key value pair yawn hama tham api me wage {} dala object hadann one.
                method: "POST",
                body: verificationJson,
                header: {//me key akat double codes damme - akk thiyen hind ake.
                    "Content-Type": "application/json"
                }
            }
    );


    if (response.ok) {
        const json = await response.json();

        if (json.status) {

//           document.getElementById("message").className="test-success";
//           document.getElementById("message").innerHTML= json.message;
            window.location = "index.html"; //redirect to main page after verification success
        } else {

            if (json.message === "email not found") { //SESSION AKA NATHI UNOTH,APIT email aka nathi wela varification code aka thibbth wadk na.a nisa sign in akt yawanw athkot aye email aka gann puluwn
                window.location = "signIn.html"; //test karnn verification code yawl project deploy karann.athkot session na.

            } else {
                document.getElementById("message").innerHTML = json.message;
            }


        }
    } else {
        document.getElementById("message").innerHTML = "verification failed.please try again.";

    }



}


