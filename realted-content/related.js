document.addEventListener("DOMContentLoaded", async function () {

    const container = document.getElementById("related-content");

    if (!container) {
        console.error("ID related-content tidak ditemukan.");
        return;
    }

    const dataURL =
        "https://cdn.jsdelivr.net/gh/rajavigorteam/KONTEN-ARTIKEL@main/realted-content/data.json";

    try {

        const response = await fetch(dataURL);

        if (!response.ok) {
            throw new Error("Data JSON gagal dimuat: " + response.status);
        }

        const articles = await response.json();

        console.log("Related Content:", articles);

        container.innerHTML = "";

        if (!Array.isArray(articles) || articles.length === 0) {
            container.innerHTML = "<p>Belum ada artikel.</p>";
            return;
        }

        articles.slice(0, 3).forEach(function (article) {

            const card = document.createElement("a");

            card.className = "post-card";
            card.href = article.url || "#";

            card.innerHTML = `
               <div class="thumb" style="width:100%; height:130px; overflow:hidden;">
    <img
        src="${article.image || ''}"
        alt="${article.title || 'Artikel'}"
        loading="lazy"
        style="width:100%; height:100%; display:block; object-fit:cover; object-position:center;"
    >
</div>

                <h3>${article.title || "Tanpa Judul"}</h3>

                <p>${article.description || ""}</p>
            `;

            container.appendChild(card);

        });

    } catch (error) {

        console.error("Related Content Error:", error);

        container.innerHTML = `
            <p>Gagal memuat artikel.</p>
        `;

    }

});
