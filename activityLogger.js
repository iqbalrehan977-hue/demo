function addActivity(action, details) {


    let user = JSON.parse(localStorage.getItem("currentUser"));


    if(!user){

        user = {
            name:"Owner"
        };

    }


    let activities = JSON.parse(localStorage.getItem("activities")) || [];



    let now = new Date();



    activities.push({

        action: action,

        user: user.name,

        details: details,

        date: now.toLocaleDateString(),

        time: now.toLocaleTimeString()

    });



    localStorage.setItem(
        "activities",
        JSON.stringify(activities)
    );


}