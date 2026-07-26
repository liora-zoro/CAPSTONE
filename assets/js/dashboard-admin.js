// ==========================================
// ADMIN DASHBOARD
// File: js/dashboard.js
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Admin Dashboard Loaded");

    // Dashboard Statistics (Sample Data)
    const stats = {
        totalReports: 245,
        pendingReports: 52,
        progressReports: 76,
        resolvedReports: 117
    };

    // Display Statistics
    document.getElementById("totalReports").textContent = stats.totalReports;
    document.getElementById("pendingReports").textContent = stats.pendingReports;
    document.getElementById("progressReports").textContent = stats.progressReports;
    document.getElementById("resolvedReports").textContent = stats.resolvedReports;

    // Current Date
    const today = new Date();

    console.log(
        "Today's Date:",
        today.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        })
    );

    // Sidebar Active Menu
    const menuItems = document.querySelectorAll(".menu li");

    menuItems.forEach(item => {
        item.addEventListener("click", function () {

            menuItems.forEach(i => i.classList.remove("active"));

            this.classList.add("active");
        });
    });

    // Card Hover Animation
    const cards = document.querySelectorAll(".dashboard-card");

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-8px)";
            card.style.transition = "0.3s";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";

        });

    });

    // Logout Button
    const logoutBtn = document.querySelector(".logout");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function (e) {

            e.preventDefault();

            const confirmLogout = confirm("Are you sure you want to logout?");

            if (confirmLogout) {

                alert("Logged out successfully!");

                // Change this later to your login page
                window.location.href = "login.html";

            }

        });

    }

    // New Announcement Button
    const announceBtn = document.querySelector(".btn-success");

    if (announceBtn) {

        announceBtn.addEventListener("click", function () {

            alert("Announcement module will be added soon.");

        });

    }

    // Auto Refresh Dashboard Every 30 Seconds
    setInterval(() => {

        console.log("Refreshing dashboard data...");

        

    }, 30000);

});