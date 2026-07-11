/* ==========================================
   Green Autos
   Vendor Profile JS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
    const userName = document.getElementById("userName");
    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");
    const profilePhone = document.getElementById("profilePhone");
    const profileCompany = document.getElementById("profileCompany");
    const nameField = document.getElementById("name");
    const emailField = document.getElementById("email");
    const phoneField = document.getElementById("phone");
    const companyField = document.getElementById("company");
    const profileForm = document.getElementById("profileForm");

    if (userName) {
        userName.innerText = currentUser.name || "Vendor";
    }

    if (profileName) {
        profileName.innerText = currentUser.name || "-";
    }
    if (profileEmail) {
        profileEmail.innerText = currentUser.email || "-";
    }
    if (profilePhone) {
        profilePhone.innerText = currentUser.phone || "-";
    }
    if (profileCompany) {
        profileCompany.innerText = currentUser.company || "-";
    }

    if (nameField) {
        nameField.value = currentUser.name || "";
    }
    if (emailField) {
        emailField.value = currentUser.email || "";
    }
    if (phoneField) {
        phoneField.value = currentUser.phone || "";
    }
    if (companyField) {
        companyField.value = currentUser.company || "";
    }

    if (profileForm) {
        profileForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const updatedName = nameField.value.trim();
            const updatedEmail = emailField.value.trim();
            const updatedPhone = phoneField.value.trim();
            const updatedCompany = companyField.value.trim();

            if (!updatedName || !updatedEmail || !updatedPhone) {
                alert("Please complete the profile fields.");
                return;
            }

            const systemUsers = JSON.parse(localStorage.getItem("systemUsers")) || [];
            const updatedUsers = systemUsers.map(user => {
                if (user.id == currentUser.id && user.role === "vendor") {
                    return {
                        ...user,
                        name: updatedName,
                        email: updatedEmail,
                        phone: updatedPhone,
                        company: updatedCompany
                    };
                }
                return user;
            });

            localStorage.setItem("systemUsers", JSON.stringify(updatedUsers));

            const updatedCurrentUser = {
                ...currentUser,
                name: updatedName,
                email: updatedEmail,
                phone: updatedPhone,
                company: updatedCompany
            };

            localStorage.setItem("currentUser", JSON.stringify(updatedCurrentUser));
            localStorage.setItem("loggedInUser", JSON.stringify(updatedCurrentUser));

            if (profileName) {
                profileName.innerText = updatedCurrentUser.name;
            }
            if (profileEmail) {
                profileEmail.innerText = updatedCurrentUser.email;
            }
            if (profilePhone) {
                profilePhone.innerText = updatedCurrentUser.phone;
            }
            if (profileCompany) {
                profileCompany.innerText = updatedCurrentUser.company || "-";
            }

            if (userName) {
                userName.innerText = updatedCurrentUser.name;
            }

            alert("Profile updated successfully.");
        });
    }
});
