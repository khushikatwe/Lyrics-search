const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");
const resultDiv = document.getElementById("result");
const lyricsDiv = document.getElementById("lyrics");

// Search songs
searchBtn.addEventListener("click", () => {
    let term = searchInput.value.trim();
    if (!term) return alert("Enter song or artist name");

    fetch(`https://api.lyrics.ovh/suggest/${term}`)
        .then(res => res.json())
        .then(data => {
            resultDiv.innerHTML = "";

            data.data.slice(0, 10).forEach(song => {
                const item = document.createElement("div");
                item.innerHTML = `
                    <strong>${song.artist.name}</strong> - ${song.title}
                    <button data-artist="${song.artist.name}" data-title="${song.title}">
                        Get Lyrics
                    </button>
                `;

                resultDiv.appendChild(item);
            });
        });
});

// Get lyrics
resultDiv.addEventListener("click", e => {
    if (e.target.tagName === "BUTTON") {
        const artist = e.target.getAttribute("data-artist");
        const title = e.target.getAttribute("data-title");

        fetch(`https://api.lyrics.ovh/v1/${artist}/${title}`)
            .then(res => res.json())
            .then(data => {
                lyricsDiv.innerHTML = `
                    <h2>${artist} - ${title}</h2>
                    <pre>${data.lyrics || "Lyrics not found."}</pre>
                `;
            });
    }
});
