document.addEventListener("DOMContentLoaded", function () {

  const container = document.getElementById("related-content");

  if (!container) {
    console.error("Element #related-content tidak ditemukan.");
    return;
  }

  const dataURL =
    "https://raw.githubusercontent.com/rajavigorteam/KONTEN-ARTIKEL/main/realted-content/data.json";

  fetch(dataURL)
    .then(response => {
      if (!response.ok) {
        throw new Error("Gagal mengambil data.json: " + response.status);
      }
      return response.json();
    })
    .then(data => {

      container.innerHTML = "";

      if (!Array.isArray(data) || data.length === 0) {
        container.innerHTML = "<p>Belum ada artikel.</p>";
        return;
      }

      data.slice(0, 3).forEach(article => {

        const card = document.createElement("a");

        card.className = "post-card";
        card.href = article.url || "#";

        card.innerHTML = `
          <div class="thumb">
            ${
              article.image
                ? `<img src="${article.image}" alt="${article.title || "Artikel"}" loading="lazy">`
                : `<span>IMAGE</span>`
            }
          </div>

          <div class="post-content">
            <h3>${article.title || "Artikel"}</h3>
            <p>${article.description || ""}</p>
          </div>
        `;

        container.appendChild(card);

      });

    })
    .catch(error => {

      console.error("Related Content Error:", error);

      container.innerHTML = `
        <p style="color:#777;">
          Konten artikel tidak dapat dimuat.
        </p>
      `;

    });

});
