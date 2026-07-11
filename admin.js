/* ==========================================
   Green Autos Fleet Management System
   Authentication Guard
========================================== */


document.addEventListener("DOMContentLoaded",()=>{


    // Get current logged user
    let currentUser = localStorage.getItem("currentUser");


    // If no login found
    if(!currentUser){

        window.location.href = "index.php";
        return;

    }


    // Convert data
    let user = JSON.parse(currentUser);


    // Show user name if element exists
    let userName = document.getElementById("userName");

    if(userName){

        userName.innerText = user.name;

    }


    // Show role if element exists
    let userRole = document.getElementById("userRole");

    if(userRole){

        userRole.innerText = user.role.toUpperCase();

    }



});
