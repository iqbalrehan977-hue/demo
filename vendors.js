/* ==========================================
   Green Autos
   Vehicle Owners / Vendors Management JS
========================================== */



document.addEventListener("DOMContentLoaded", function(){


    loadVendors();

    updateVendorCards();


});







// ===============================
// Add Vendor / Owner
// ===============================


let vendorForm =
document.getElementById("vendorForm");



if(vendorForm){


vendorForm.addEventListener("submit", function(e){


    e.preventDefault();



    let vendors =
    JSON.parse(localStorage.getItem("vendors")) || [];




    let newVendor = {


        id: Date.now(),


        name:
        document.getElementById("vendorName").value,


        company:
        document.getElementById("vendorCompany").value,


        phone:
        document.getElementById("vendorPhone").value,


        email:
        document.getElementById("vendorEmail").value,


        date:
        document.getElementById("vendorDate").value,


        address:
        document.getElementById("vendorAddress").value,


        status:
        document.getElementById("vendorStatus").value



    };





    vendors.push(newVendor);



    localStorage.setItem(
        "vendors",
        JSON.stringify(vendors)
    );



    alert("Vehicle owner added successfully");



    vendorForm.reset();



    loadVendors();

    updateVendorCards();



});



}
// ===============================
// Load Vendors Table
// ===============================


function loadVendors(){


    let table =
    document.getElementById("vendorsTable");



    if(!table){
        return;
    }



    let vendors =
    JSON.parse(localStorage.getItem("vendors")) || [];



   let vehicles =
JSON.parse(localStorage.getItem("vehicles")) || [];



    table.innerHTML = "";



    vendors.forEach((vendor,index)=>{


        // Count vehicles linked with vendor


        let vehicleCount =
        vehicles.filter(
            vehicle => vehicle.vendorId == vendor.id
        ).length;





        table.innerHTML += `


        <tr>



        <td>
        ${index + 1}
        </td>





        <td>
        ${vendor.name}
        </td>





        <td>
        ${vendor.company || "-"}
        </td>





        <td>
        ${vendor.phone}
        </td>





        <td>

        <span class="badge bg-primary">

        ${vehicleCount}

        </span>

        </td>






        <td>
        ${vendor.status}
        </td>






        <td>



        <button
        class="btn btn-primary btn-sm me-1"
        onclick="editVendor(${vendor.id})">


        Edit


        </button>





        <button
        class="btn btn-danger btn-sm"
        onclick="deleteVendor(${vendor.id})">


        Delete


        </button>




        </td>





        </tr>



        `;



    });



}








// ===============================
// Delete Vendor
// ===============================


function deleteVendor(id){



    let vendors =
    JSON.parse(localStorage.getItem("vendors")) || [];



    vendors =
    vendors.filter(
        vendor => vendor.id !== id
    );



    localStorage.setItem(
        "vendors",
        JSON.stringify(vendors)
    );



    loadVendors();

    updateVendorCards();



}
// ===============================
// Edit Vendor / Owner
// ===============================


function editVendor(id){


    let vendors =
    JSON.parse(localStorage.getItem("vendors")) || [];



    let vendor =
    vendors.find(item => item.id === id);



    if(!vendor){
        return;
    }




    document.getElementById("editVendorId").value =
    vendor.id;



    document.getElementById("editVendorName").value =
    vendor.name;



    document.getElementById("editVendorCompany").value =
    vendor.company;



    document.getElementById("editVendorPhone").value =
    vendor.phone;



    document.getElementById("editVendorStatus").value =
    vendor.status;






    let modal =
    new bootstrap.Modal(
        document.getElementById("editVendorModal")
    );



    modal.show();



}








// ===============================
// Update Vendor
// ===============================


let updateVendorBtn =
document.getElementById("updateVendorBtn");



if(updateVendorBtn){


updateVendorBtn.addEventListener("click", function(){



    let id =
    Number(
    document.getElementById("editVendorId").value
    );



    let vendors =
    JSON.parse(localStorage.getItem("vendors")) || [];




    vendors =
    vendors.map(vendor=>{



        if(vendor.id === id){



            vendor.name =
            document.getElementById("editVendorName").value;



            vendor.company =
            document.getElementById("editVendorCompany").value;



            vendor.phone =
            document.getElementById("editVendorPhone").value;



            vendor.status =
            document.getElementById("editVendorStatus").value;



        }



        return vendor;



    });





    localStorage.setItem(
        "vendors",
        JSON.stringify(vendors)
    );





    loadVendors();

    updateVendorCards();




    bootstrap.Modal
    .getInstance(
        document.getElementById("editVendorModal")
    )
    .hide();




});



}








// ===============================
// Dashboard Cards
// ===============================


function updateVendorCards(){



    let vendors =
    JSON.parse(localStorage.getItem("vendors")) || [];



    let vehicles =
JSON.parse(localStorage.getItem("vehicles")) || [];





    let total =
    document.getElementById("totalVendors");



    let totalVehicles =
    document.getElementById("vendorVehicles");



    let active =
    document.getElementById("activeVendors");






    if(total){

        total.innerText =
        vendors.length;

    }





    if(totalVehicles){

        totalVehicles.innerText =
        vehicles.length;

    }





    if(active){

        active.innerText =
        vendors.filter(
            vendor=>vendor.status==="Active"
        ).length;

    }




}








// ===============================
// Search Vendors
// ===============================


let searchVendor =
document.getElementById("searchVendors");



if(searchVendor){


searchVendor.addEventListener("keyup", function(){



    let value =
    this.value.toLowerCase();




    document
    .querySelectorAll("#vendorsTable tr")
    .forEach(row=>{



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