// ==========================================
// Green Autos Fleet Management System
// Role Selection
// ==========================================


document.addEventListener("DOMContentLoaded", () => {


    const userData = JSON.parse(
        localStorage.getItem("loggedInUser")
    );


    if (!userData) {

        window.location.href = "index.php";
        return;

    }



    const adminCard = document.getElementById("adminCard");

    const entryCard = document.getElementById("entryCard");

    const ownerCard = document.getElementById("ownerCard");



    adminCard.addEventListener("click", () => {


        if(userData.role === "admin"){

            localStorage.setItem(
                "selectedRole",
                "admin"
            );

            window.location.href =
            "admin-dashboard.php";

        }
        else{

            alert("You don't have Admin access");

        }


    });





    entryCard.addEventListener("click", () => {


        if(userData.role === "entry"){

            localStorage.setItem(
                "selectedRole",
                "entry"
            );

            window.location.href =
            "entry-dashboard.php";

        }
        else{

            alert("You don't have Data Entry access");

        }


    });






    ownerCard.addEventListener("click", () => {


        if(userData.role === "owner"){

            localStorage.setItem(
                "selectedRole",
                "owner"
            );


            window.location.href =
            "owner-dashboard.php";

        }
        else{

            alert("You don't have Owner access");

        }


    });



});
