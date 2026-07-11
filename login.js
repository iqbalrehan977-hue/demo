/* ==========================================
   Green Autos Fleet Management System
   Login System
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById("loginForm");
    const errorBox = document.getElementById("error");

    /* ==========================
       Load Users
    ========================== */

    let users = JSON.parse(localStorage.getItem("systemUsers")) || [];

    /* ==========================
       Default Admin
    ========================== */

    if (!users.find(user => user.username === "admin")) {

        users.push({
            id: Date.now(),
            name: "Administrator",
            username: "admin",
            password: "admin123",
            email: "admin@greenautos.com",
            phone: "",
            role: "admin",
            status: "Active"
        });

    }

    /* ==========================
       Default User
    ========================== */

    if (!users.find(user => user.username === "user")) {

        users.push({
            id: Date.now() + 1,
            name: "Office User",
            username: "user",
            password: "user123",
            email: "",
            phone: "",
            role: "user",
            status: "Active"
        });

    }

    /* ==========================
       Default Vendor
    ========================== */

    if (!users.find(user => user.username === "vendor")) {
    
        users.push({
            id: Date.now() + 2,
            name: "Vendor User",
            username: "vendor",
            password: "vendor123",
            email: "",
            phone: "",
            role: "vendor",
            status: "Active"
        });
    
    }

    localStorage.setItem("systemUsers", JSON.stringify(users));

    function findMatchingVendor(user) {
        const vendors = JSON.parse(localStorage.getItem("vendors")) || [];
        if (!vendors.length) {
            return null;
        }

        const normalize = value => String(value || "").trim().toLowerCase();
        const userEmail = normalize(user.email);
        const userPhone = normalize(user.phone);
        const userName = normalize(user.name);
        const userVendorId = String(user.vendorId || user.id || "");

        let matchedVendor = vendors.find(vendor =>
            String(vendor.id) === userVendorId ||
            String(vendor.vendorId || "") === userVendorId
        );

        if (matchedVendor) {
            return matchedVendor;
        }

        if (userEmail) {
            matchedVendor = vendors.find(vendor => normalize(vendor.email) === userEmail);
            if (matchedVendor) {
                return matchedVendor;
            }
        }

        if (userPhone) {
            matchedVendor = vendors.find(vendor => normalize(vendor.phone) === userPhone);
            if (matchedVendor) {
                return matchedVendor;
            }
        }

        if (userName) {
            matchedVendor = vendors.find(vendor => normalize(vendor.name) === userName);
            if (matchedVendor) {
                return matchedVendor;
            }
        }

        if (vendors.length === 1) {
            return vendors[0];
        }

        return null;
    }

    /* ==========================
       Login
    ========================== */

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();
        const role = document.getElementById("role").value;

        errorBox.innerHTML = "";

        if (username === "" || password === "" || role === "") {

            errorBox.innerHTML = "Please fill all fields.";
            return;

        }

        const loggedUser = users.find(user =>

            user.username === username &&
            user.password === password &&
            user.role === role &&
            user.status === "Active"

        );

        if (!loggedUser) {

            errorBox.innerHTML = "Invalid Username, Password or Role.";
            return;

        }

        /* Save Session */

        if (loggedUser.role === "vendor") {
            const matchedVendor = findMatchingVendor(loggedUser);
            if (matchedVendor) {
                loggedUser.vendorId = matchedVendor.id;
                const userIndex = users.findIndex(user => user.id === loggedUser.id);
                if (userIndex !== -1) {
                    users[userIndex].vendorId = matchedVendor.id;
                    localStorage.setItem("systemUsers", JSON.stringify(users));
                }
            }
        }

        localStorage.setItem(
            "currentUser",
            JSON.stringify(loggedUser)
        );

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(loggedUser)
        );

        localStorage.setItem("role", loggedUser.role);

        /* Activity Log */

        let logs = JSON.parse(localStorage.getItem("activityLogs")) || [];

        logs.push({

            id: Date.now(),
            type: "Login",
            user: loggedUser.name,
            message: "User Logged In",
            date: new Date().toLocaleString()

        });

        localStorage.setItem(
            "activityLogs",
            JSON.stringify(logs)
        );

        /* ==========================
           Role Redirect
        ========================== */

        switch (loggedUser.role) {

            case "admin":
                window.location.href = "dashboard.html";
                break;

            case "user":
                window.location.href = "../user/dashboard.html";
                break;

            case "vendor":
                window.location.href = "../vendor/dashboard.html";
                break;

            default:
                errorBox.innerHTML = "Invalid User Role";
        }

    });

});