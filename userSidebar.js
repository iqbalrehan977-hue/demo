/* ==========================================
   Green Autos
   User Sidebar
========================================== */


function loadUserSidebar(){


let sidebar = `


<div class="sidebar">


<div class="sidebar-brand">

<h3>
<i class="bi bi-car-front"></i>
Green Autos
</h3>

<p>
User Panel
</p>

</div>




<ul class="sidebar-menu">



<li>
<a href="dashboard.php">

<i class="bi bi-speedometer2"></i>
Dashboard

</a>
</li>




<li>
<a href="vehicles.php">

<i class="bi bi-car-front-fill"></i>
Vehicles

</a>
</li>




<li>
<a href="drivers.php">

<i class="bi bi-person-badge"></i>
Drivers

</a>
</li>




<li>
<a href="expenses.php">

<i class="bi bi-cash-stack"></i>
Expenses

</a>
</li>

<li>
<a href="cashCollection.php">

<i class="bi bi-wallet2"></i>
Cash Collection

</a>
</li>

<li>
<a href="assignment.php">

<i class="bi bi-clock-history"></i>
Assignment

</a>
</li>

<li>
<a href="maintenance.php">

<i class="bi bi-tools"></i>
Maintenance

</a>
</li>

<li>
<a href="reports.php">

<i class="bi bi-bar-chart"></i>
Reports

</a>
</li>









<li>

<a href="#" onclick="logoutUser(event); return false;">

<i class="bi bi-box-arrow-right"></i>

Logout

</a>

</li>



</ul>



</div>


`;



document.getElementById("sidebar").innerHTML = sidebar;


}




document.addEventListener(
"DOMContentLoaded",
loadUserSidebar
);

function logoutUser(event){
    
    if(event){
        event.preventDefault();
    }
    
    localStorage.removeItem("currentUser");
    window.location.href="../admin/index.php";

}
