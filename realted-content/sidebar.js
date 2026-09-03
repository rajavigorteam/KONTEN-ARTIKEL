document.addEventListener("DOMContentLoaded", async function () {

    const sidebar = document.querySelector(".sidebar");

    if (!sidebar) return;

    const url =
        "https://cdn.jsdelivr.net/gh/rajavigorteam/KONTEN-ARTIKEL@main/realted-content/sidebar.json";

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Gagal mengambil sidebar");
        }

        const data = await response.json();

        sidebar.innerHTML = data.html.join("");

    } catch (error) {

        console.error("Sidebar Error:", error);

    }

});
