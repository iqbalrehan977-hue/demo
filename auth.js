function loginUser(name, role){

    let user = {

        name:name,

        role:role,

        loginTime:new Date().toLocaleString()

    };


    localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
    );


    if(typeof addActivity === "function"){

        addActivity(
            "Login",
            "logged into the system"
        );

    }


}