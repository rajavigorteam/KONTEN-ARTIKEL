document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("related-content");

  try {
    const response = await fetch(
      "https://raw.githubusercontent.com/USERNAME/REPOSITORY/main/data.json"
    );

    if (!response.ok) {
      throw new Error("Gagal mengambil data");
    }

    const articles = await response.json();

    container.innerHTML = "";

    articles.slice(0, 3).forEach(article => {
      const card = document.createElement("a");

      card.className = "post-card";
      card.href = article.url;

      card.innerHTML = `
        <div class="thumb">
          <img src="${article.image}" alt="${article.title}" loading="lazy">
        </div>

        <h3>${article.title}</h3>
        <p>${article.description}</p>
      `;

      container.appendChild(card);
    });

  } catch (error) {
    console.error(error);
    container.innerHTML = "<p>Konten belum tersedia.</p>";
  }
});
