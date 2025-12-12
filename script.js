const btn = document.getElementById("generateBtn");
const input = document.getElementById("urlInput");
const qrBox = document.getElementById("qrBox");

btn.addEventListener("click", () => {
    const url = input.value.trim();

    if (url === "") {
        qrBox.innerHTML = "<p>Please enter a URL</p>";
        return;
    }

    qrBox.innerHTML = `
        <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(url)}">
    `;
});
