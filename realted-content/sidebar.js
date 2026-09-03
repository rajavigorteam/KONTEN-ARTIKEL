document.addEventListener("DOMContentLoaded", async function () {

    const categoryContainer = document.getElementById("sidebar-categories");
    const recentContainer = document.getElementById("sidebar-recent-posts");
    const searchForm = document.getElementById("sidebar-search");
    const searchInput = document.getElementById("sidebar-search-input");
    const searchResults = document.getElementById("search-results");

    const dataURL =
        "https://cdn.jsdelivr.net/gh/rajavigorteam/KONTEN-ARTIKEL@main/realted-content/data.json";

    try {

        const response = await fetch(dataURL);

        if (!response.ok) {
            throw new Error("Gagal mengambil data: " + response.status);
        }

        const articles = await response.json();

        /* =========================
           CATEGORIES
        ========================= */

        if (categoryContainer) {

            const categories = {};

            articles.forEach(article => {

                if (article.category) {

                    if (!categories[article.category]) {
                        categories[article.category] = 0;
                    }

                    categories[article.category]++;

                }

            });

            categoryContainer.innerHTML = "";

            Object.entries(categories).forEach(([name, count]) => {

                categoryContainer.innerHTML += `
                    <li>
                        <a href="#" data-category="${name}">
                            ${name}
                            <span>${count}</span>
                        </a>
                    </li>
                `;

            });

            if (Object.keys(categories).length === 0) {
                categoryContainer.innerHTML =
                    "<li>Belum ada kategori.</li>";
            }

        }


        /* =========================
           RECENT POSTS
        ========================= */

        if (recentContainer) {

            recentContainer.innerHTML = "";

            const recentPosts = [...articles]
                .filter(article => article.date)
                .sort((a, b) =>
                    new Date(b.date) - new Date(a.date)
                )
                .slice(0, 5);

            recentPosts.forEach(article => {

                const date = new Date(article.date);

                const formattedDate =
                    date.toLocaleDateString("id-ID", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    });

                recentContainer.innerHTML += `
                    <a class="recent" href="${article.url || "#"}">
                        <strong>${article.title || "Tanpa Judul"}</strong>
                        <small>${formattedDate}</small>
                    </a>
                `;

            });

            if (recentPosts.length === 0) {
                recentContainer.innerHTML =
                    "<p>Belum ada artikel terbaru.</p>";
            }

        }


        /* =========================
           SEARCH
        ========================= */

        if (searchForm) {

            searchForm.addEventListener("submit", function (event) {

                event.preventDefault();

                const keyword =
                    searchInput.value.trim().toLowerCase();

                if (!keyword) {
                    searchResults.innerHTML = "";
                    return;
                }

                const results = articles.filter(article => {

                    const title =
                        (article.title || "").toLowerCase();

                    const description =
                        (article.description || "").toLowerCase();

                    const category =
                        (article.category || "").toLowerCase();

                    return (
                        title.includes(keyword) ||
                        description.includes(keyword) ||
                        category.includes(keyword)
                    );

                });

                if (results.length === 0) {

                    searchResults.innerHTML = `
                        <p>Tidak ditemukan artikel.</p>
                    `;

                    return;
                }

                searchResults.innerHTML = `
                    <div class="search-list">
                        ${results.slice(0, 5).map(article => `
                            <a href="${article.url || "#"}">
                                ${article.title || "Tanpa Judul"}
                            </a>
                        `).join("")}
                    </div>
                `;

            });

        }

    } catch (error) {

        console.error("Sidebar Error:", error);

        if (categoryContainer) {
            categoryContainer.innerHTML =
                "<li>Gagal memuat kategori.</li>";
        }

        if (recentContainer) {
            recentContainer.innerHTML =
                "<p>Gagal memuat artikel.</p>";
        }

    }

});
