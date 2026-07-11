/* ==========================================
   Green Autos
   Maintenance Management JS
========================================== */


document.addEventListener("DOMContentLoaded", function(){


    loadVehicles();

    loadMaintenance();

    updateCards();



});





// ===============================
// Load Vehicles Dropdown
// ===============================


function loadVehicles(){


    let vehicleSelect = document.getElementById("vehicleSelect");


    if(!vehicleSelect){
        return;
    }



    let vehicles =
    JSON.parse(localStorage.getItem("fleetVehicles")) || [];



    vehicleSelect.innerHTML = `

        <option value="">
            Choose Vehicle
        </option>

    `;



    vehicles.forEach((vehicle,index)=>{


        vehicleSelect.innerHTML += `

        <option value="${index}">

            ${
                vehicle.name ||
                vehicle.vehicleName ||
                vehicle.number ||
                "Vehicle"
            }

        </option>

        `;


    });



}
// ===============================
// Save Maintenance Record
// ===============================


let maintenanceForm = document.getElementById("maintenanceForm");


if(maintenanceForm){


maintenanceForm.addEventListener("submit", function(e){


    e.preventDefault();



    let records =
    JSON.parse(localStorage.getItem("maintenance")) || [];



    let newRecord = {


        id: Date.now(),


        vehicle:
        document.getElementById("vehicleSelect").value,


        type:
        document.getElementById("maintenanceType").value,


        date:
        document.getElementById("maintenanceDate").value,


        cost:
        Number(document.getElementById("maintenanceAmount").value),


        status:
        document.getElementById("maintenanceStatus").value,


        description:
        document.getElementById("maintenanceDescription").value



    };
let editId = localStorage.getItem("editMaintenanceId");


if(editId){


    records = records.map(record => {


        if(record.id == editId){


            return {

                id: record.id,
                vehicle: newRecord.vehicle,
                type: newRecord.type,
                date: newRecord.date,
                cost: newRecord.cost,
                status: newRecord.status,
                description: newRecord.description

            };


        }


        return record;


    });


    localStorage.removeItem("editMaintenanceId");


}
else{


    records.push(newRecord);


}



localStorage.setItem(
    "maintenance",
    JSON.stringify(records)
);


    records.push(newRecord);



    localStorage.setItem(
        "maintenance",
        JSON.stringify(records)
    );



    alert("Maintenance record saved successfully");



    maintenanceForm.reset();



    loadMaintenance();

    updateCards();



});



}
// ===============================
// Load Maintenance Table
// ===============================


function loadMaintenance(){


    let table = document.getElementById("maintenanceTable");


    if(!table){
        return;
    }



    let records =
    JSON.parse(localStorage.getItem("maintenance")) || [];



    let vehicles =
    JSON.parse(localStorage.getItem("fleetVehicles")) || [];



    table.innerHTML = "";



    records.forEach((record,index)=>{


        let vehicleName = "Unknown Vehicle";

        let resolvedVehicle = null;
        if (record.vehicleId !== undefined && record.vehicleId !== null) {
            resolvedVehicle = vehicles.find(v => String(v.id) === String(record.vehicleId));
        }

        if (!resolvedVehicle && record.vehicle !== undefined && record.vehicle !== null) {
            resolvedVehicle = vehicles[record.vehicle] || vehicles.find(v => String(v.id) === String(record.vehicle));
            if (!resolvedVehicle && /^\d+$/.test(String(record.vehicle))) {
                const numericIndex = Number(record.vehicle);
                const fleetVehicles = JSON.parse(localStorage.getItem("fleetVehicles")) || [];
                resolvedVehicle = fleetVehicles[numericIndex] || null;
            }
        }

        if (resolvedVehicle) {
            vehicleName =
                resolvedVehicle.name ||
                resolvedVehicle.vehicleName ||
                resolvedVehicle.number ||
                "Vehicle";
        }


        table.innerHTML += `


        <tr>


        <td>
        ${index + 1}
        </td>


        <td>
        ${vehicleName}
        </td>



        <td>
        ${record.type}
        </td>



        <td>
        ${record.date}
        </td>



        <td>
        Rs ${record.cost}
        </td>



        <td>
        ${record.status}
        </td>



        <td>
        ${record.description}
        </td>



        <td>

<td>

<button 
class="btn btn-primary btn-sm me-1"
onclick="editMaintenance(${record.id})">

Edit

</button>


<button 
class="btn btn-danger btn-sm"
onclick="deleteMaintenance(${record.id})">

Delete

</button>


</td>

        </td>



        </tr>



        `;



    });



}
// ===============================
// Delete Maintenance
// ===============================


function deleteMaintenance(id){


    let records =
    JSON.parse(localStorage.getItem("maintenance")) || [];



    records =
    records.filter(record => record.id !== id);



    localStorage.setItem(
        "maintenance",
        JSON.stringify(records)
    );



    loadMaintenance();

    updateCards();



}






// ===============================
// Update Dashboard Cards
// ===============================


function updateCards(){



    let records =
    JSON.parse(localStorage.getItem("maintenance")) || [];



    let total =
    document.getElementById("totalMaintenance");



    let pending =
    document.getElementById("pendingService");



    let cost =
    document.getElementById("totalCost");




    if(total){

        total.innerText = records.length;

    }



    if(pending){

        let pendingCount =
        records.filter(
            item => item.status === "Pending"
        ).length;


        pending.innerText = pendingCount;

    }




    if(cost){


        let totalAmount =
        records.reduce(
            (sum,item)=>sum + Number(item.cost || 0),
            0
        );



        cost.innerText =
        "Rs " + totalAmount;


    }




}







// ===============================
// Search Maintenance
// ===============================


let searchBox =
document.getElementById("searchMaintenance");



if(searchBox){


searchBox.addEventListener("keyup", function(){


    let value =
    this.value.toLowerCase();



    let rows =
    document.querySelectorAll("#maintenanceTable tr");



    rows.forEach(row=>{


        row.style.display =
        row.innerText
        .toLowerCase()
        .includes(value)
        ?
        ""
        :
        "none";


    });



});


}
// ===============================
// Edit Maintenance
// ===============================

function editMaintenance(id){


    let records =
    JSON.parse(localStorage.getItem("maintenance")) || [];


    let record =
    records.find(item => item.id === id);



    if(!record){
        return;
    }



    document.getElementById("vehicleSelect").value =
    record.vehicle;


    document.getElementById("maintenanceType").value =
    record.type;


    document.getElementById("maintenanceDate").value =
    record.date;


    document.getElementById("maintenanceAmount").value =
    record.cost;


    document.getElementById("maintenanceStatus").value =
    record.status;


    document.getElementById("maintenanceDescription").value =
    record.description;



    localStorage.setItem(
        "editMaintenanceId",
        id
    );



    document.querySelector("#maintenanceForm button[type='submit']").innerText =
    "Update Record";


}