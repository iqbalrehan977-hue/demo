/* ==========================================
   Green Autos Fleet Management System
   Dashboard JS
========================================== */


document.addEventListener("DOMContentLoaded", () => {


    // Get Data From LocalStorage

    let vehicles =
        JSON.parse(localStorage.getItem("fleetVehicles")) || [];


    let drivers =
        JSON.parse(localStorage.getItem("drivers")) || [];


    let maintenance =
        JSON.parse(localStorage.getItem("maintenance")) || [];


    let expenses =
        JSON.parse(localStorage.getItem("fleetExpenses")) || [];




    // Update Dashboard Cards


    const vehicleCount =
        document.getElementById("vehicleCount");


    const driverCount =
        document.getElementById("driverCount");


    const maintenanceCount =
        document.getElementById("maintenanceCount");


    const expenseCount =
        document.getElementById("expenseCount");




    if(vehicleCount){

        vehicleCount.innerText = vehicles.length;

    }



    if(driverCount){

        driverCount.innerText = drivers.length;

    }



    if(maintenanceCount){

        maintenanceCount.innerText = maintenance.length;

    }



    if(expenseCount){

        expenseCount.innerText = expenses.length;

    }



});