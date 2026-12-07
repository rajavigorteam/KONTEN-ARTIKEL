
(async function () {

    async function loadSidebar() {

        const sidebars = document.querySelectorAll(".sidebar");

        const url = "https://raw.githubusercontent.com/rajavigorteam/KONTEN-ARTIKEL/main/realted-content/sidebar.json";

        try {

            const response = await fetch(url, {
                cache: "no-store"
            });

            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }

            const data = await response.json();

            if (!Array.isArray(data.html)) {
                throw new Error("JSON tidak valid");
            }

            sidebars.forEach(function (sidebar) {
                sidebar.innerHTML = data.html.join("");
            });

            console.log("SIDEBAR SUCCESS:", data.html.length);
            console.log("SIDEBAR DATA:", data.html);

        } catch (error) {
            console.error("SIDEBAR ERROR:", error);
        }

    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", loadSidebar);
    } else {
        loadSidebar();
    }

})();
