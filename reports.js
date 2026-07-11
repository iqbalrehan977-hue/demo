/* ==========================================
   Green Autos
   Reports Management JS
========================================== */



document.addEventListener("DOMContentLoaded", function(){


    loadReportCards();

    generateReport();


});






// ===============================
// Load Dashboard Cards
// ===============================


function loadReportCards(){



    let vehicles =
    JSON.parse(localStorage.getItem("fleetVehicles")) || [];



    let drivers =
    JSON.parse(localStorage.getItem("drivers")) || [];



    let expenses =
    JSON.parse(localStorage.getItem("expenses")) || [];



    let maintenance =
    JSON.parse(localStorage.getItem("maintenance")) || [];




    document.getElementById("reportVehicles").innerText =
    vehicles.length;




    document.getElementById("reportDrivers").innerText =
    drivers.length;




    let totalExpense =
    expenses.reduce(
        (sum,item)=>sum + Number(item.amount || item.cost || 0),
        0
    );



    document.getElementById("reportExpenses").innerText =
    "Rs " + totalExpense;





    let totalMaintenance =
    maintenance.reduce(
        (sum,item)=>sum + Number(item.cost || 0),
        0
    );



    document.getElementById("reportMaintenance").innerText =
    "Rs " + totalMaintenance;



}
// ===============================
// Generate Report
// ===============================


let generateBtn =
document.getElementById("generateReport");



if(generateBtn){


generateBtn.addEventListener("click", function(){


    generateReport();


});


}







function generateReport(){


    let type =
    document.getElementById("reportType")?.value || "all";



    let table =
    document.getElementById("reportTableBody");



    if(!table){
        return;
    }



    table.innerHTML = "";



    if(type === "vehicle" || type === "all"){


        loadVehicleReport(table);


    }



    if(type === "driver" || type === "all"){


        loadDriverReport(table);


    }



    if(type === "expense" || type === "all"){


        loadExpenseReport(table);


    }



    if(type === "maintenance" || type === "all"){


        loadMaintenanceReport(table);


    }



}







// ===============================
// Vehicle Report
// ===============================


function loadVehicleReport(table){


    let vehicles =
    JSON.parse(localStorage.getItem("fleetVehicles")) || [];



    vehicles.forEach((vehicle,index)=>{


        table.innerHTML += `

        <tr>

        <td>${index+1}</td>

        <td>
        Vehicle
        </td>

        <td>
        ${
        vehicle.name ||
        vehicle.vehicleName ||
        vehicle.number ||
        "Vehicle"
        }
        </td>

        <td>
        -
        </td>

        <td>
        -
        </td>

        </tr>

        `;


    });


}







// ===============================
// Driver Report
// ===============================


function loadDriverReport(table){


    let drivers =
    JSON.parse(localStorage.getItem("drivers")) || [];



    drivers.forEach((driver,index)=>{


        table.innerHTML += `


        <tr>


        <td>
        ${index+1}
        </td>


        <td>
        Driver
        </td>


        <td>
        ${
        driver.name ||
        driver.driverName ||
        "Driver"
        }
        </td>


        <td>
        -
        </td>


        <td>
        -
        </td>


        </tr>


        `;


    });


}
// ===============================
// Expense Report
// ===============================


function loadExpenseReport(table){


    let expenses =
    JSON.parse(localStorage.getItem("expenses")) || [];



    expenses.forEach((expense,index)=>{


        table.innerHTML += `


        <tr>


        <td>
        ${index+1}
        </td>


        <td>
        Expense
        </td>


        <td>
        ${
        expense.title ||
        expense.description ||
        "Expense"
        }
        </td>


        <td>
        ${
        expense.date || "-"
        }
        </td>


        <td>
        Rs ${
        expense.amount ||
        expense.cost ||
        0
        }
        </td>


        </tr>


        `;


    });



}







// ===============================
// Maintenance Report
// ===============================


function loadMaintenanceReport(table){


    let maintenance =
    JSON.parse(localStorage.getItem("maintenance")) || [];



    maintenance.forEach((item,index)=>{


        table.innerHTML += `


        <tr>


        <td>
        ${index+1}
        </td>


        <td>
        Maintenance
        </td>


        <td>
        ${
        item.type ||
        "Service"
        }
        </td>


        <td>
        ${
        item.date ||
        "-"
        }
        </td>


        <td>
        Rs ${
        item.cost ||
        0
        }
        </td>


        </tr>


        `;


    });



}







// ===============================
// Financial Summary
// ===============================


function loadFinancialSummary(){


    let box =
    document.getElementById("financialSummary");



    if(!box){
        return;
    }




    let expenses =
    JSON.parse(localStorage.getItem("expenses")) || [];



    let maintenance =
    JSON.parse(localStorage.getItem("maintenance")) || [];




    let expenseTotal =
    expenses.reduce(
        (sum,item)=>
        sum + Number(item.amount || item.cost || 0),
        0
    );



    let maintenanceTotal =
    maintenance.reduce(
        (sum,item)=>
        sum + Number(item.cost || 0),
        0
    );



    box.innerHTML = `


    <li class="list-group-item">
    Total Expenses:
    Rs ${expenseTotal}
    </li>



    <li class="list-group-item">
    Total Maintenance:
    Rs ${maintenanceTotal}
    </li>



    `;



}





document.addEventListener(
"DOMContentLoaded",
function(){


    loadFinancialSummary();


});