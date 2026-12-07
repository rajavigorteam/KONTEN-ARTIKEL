
document.addEventListener("DOMContentLoaded", async function () {

    const sidebar = document.querySelector(".sidebar");

    if (!sidebar) return;

    const url =
        "https://cdn.jsdelivr.net/gh/rajavigorteam/KONTEN-ARTIKEL@main/realted-content/sidebar.json";

    try {

        const response = await fetch(url + "?v=" + Date.now(), {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Gagal mengambil sidebar");
        }

        const data = await response.json();

        if (!Array.isArray(data.html)) {
            throw new Error("Format sidebar JSON tidak valid");
        }

        sidebar.innerHTML = data.html.join("");

        console.log("Sidebar berhasil dimuat:", data.html.length);

        sidebar.querySelectorAll("img").forEach(function (img) {

            img.addEventListener("error", function () {
                console.error("Gambar gagal dimuat:", img.src);
            });

        });

    } catch (error) {

        console.error("Sidebar Error:", error);

    }

});
