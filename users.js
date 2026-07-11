/* ==========================================
   Green Autos
   Users Management JS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    loadUsers();
    updateUserCards();

});


/* ==========================================
   Add User
========================================== */

const userForm = document.getElementById("userForm");

if (userForm) {

    userForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let users = JSON.parse(localStorage.getItem("systemUsers")) || [];

        let role = document.getElementById("userRole").value;

        let newUser = {

            id: Date.now(),

            name: document.getElementById("userName").value.trim(),

            username: document.getElementById("userUsername").value.trim(),

            email: document.getElementById("userEmail").value.trim(),

            phone: document.getElementById("userPhone").value.trim(),

            vendorId: role === "vendor"
                ? "VEN-" + Date.now()
                : "-",

            role: role,

            status: document.getElementById("userStatus").value,

            password: document.getElementById("userPassword").value

        };

        users.push(newUser);

        localStorage.setItem(
            "systemUsers",
            JSON.stringify(users)
        );

        alert("User Added Successfully");

        userForm.reset();

        loadUsers();

        updateUserCards();

    });

}


/* ==========================================
   Load Users
========================================== */

function loadUsers() {

    let table = document.getElementById("usersTable");

    if (!table) return;

    let users = JSON.parse(localStorage.getItem("systemUsers")) || [];

    table.innerHTML = "";

    users.forEach((user, index) => {

        table.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>${user.name}</td>

            <td>${user.username}</td>

            <td>${user.email}</td>

            <td>${user.phone}</td>

            <td>${user.vendorId || "-"}</td>

            <td>${user.role}</td>

            <td>${user.status}</td>

            <td>

                <button
                    class="btn btn-primary btn-sm"
                    onclick="editUser(${user.id})">

                    Edit

                </button>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteUser(${user.id})">

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

}
/* ==========================================
   Delete User
========================================== */

function deleteUser(id){

    if(!confirm("Are you sure you want to delete this user?")){
        return;
    }

    let users =
    JSON.parse(localStorage.getItem("systemUsers")) || [];

    users = users.filter(user => user.id !== id);

    localStorage.setItem(
        "systemUsers",
        JSON.stringify(users)
    );

    loadUsers();
    updateUserCards();

}


/* ==========================================
   Edit User
========================================== */

function editUser(id){

    let users =
    JSON.parse(localStorage.getItem("systemUsers")) || [];

    let user =
    users.find(u => u.id === id);

    if(!user) return;

    document.getElementById("editUserId").value = user.id;
    document.getElementById("editUserName").value = user.name;
    document.getElementById("editUserRole").value = user.role;
    document.getElementById("editUserStatus").value = user.status;

    let modal =
    new bootstrap.Modal(
        document.getElementById("editUserModal")
    );

    modal.show();

}


/* ==========================================
   Update User
========================================== */

const updateBtn =
document.getElementById("updateUserBtn");

if(updateBtn){

    updateBtn.addEventListener("click", function(){

        let id =
        Number(document.getElementById("editUserId").value);

        let users =
        JSON.parse(localStorage.getItem("systemUsers")) || [];

        users = users.map(user => {

            if(user.id === id){

                user.name =
                document.getElementById("editUserName").value.trim();

                user.role =
                document.getElementById("editUserRole").value;

                user.status =
                document.getElementById("editUserStatus").value;

            }

            return user;

        });

        localStorage.setItem(
            "systemUsers",
            JSON.stringify(users)
        );

        bootstrap.Modal
        .getInstance(
            document.getElementById("editUserModal")
        )
        .hide();

        loadUsers();
        updateUserCards();

        alert("User Updated Successfully");

    });

}
/* ==========================================
   Dashboard Cards
========================================== */

function updateUserCards(){

    let users =
    JSON.parse(localStorage.getItem("systemUsers")) || [];

    let total =
    document.getElementById("totalUsers");

    let admin =
    document.getElementById("adminUsers");

    let vendor =
    document.getElementById("vendorUsers");

    if(total){
        total.innerText = users.length;
    }

    if(admin){
        admin.innerText =
        users.filter(user => user.role === "admin").length;
    }

    if(vendor){
        vendor.innerText =
        users.filter(user => user.role === "vendor").length;
    }

}


/* ==========================================
   Search Users
========================================== */

const search =
document.getElementById("searchUsers");

if(search){

    search.addEventListener("keyup", function(){

        let value =
        this.value.toLowerCase();

        document.querySelectorAll("#usersTable tr")
        .forEach(row => {

            row.style.display =
            row.innerText.toLowerCase().includes(value)
            ? ""
            : "none";

        });

    });

}