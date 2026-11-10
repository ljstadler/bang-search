if (window.location.pathname === "/search") {
    const { bangs } = await import("./bangs.js");

    const defaultBang = bangs["ecosia"];

    const query = new URLSearchParams(window.location.search).get("q");

    if (!query) window.location.replace(window.location.origin);
    else {
        const parts = query.trim().split(" ");
        let selectedBang = defaultBang;
        const cleanParts = [];

        for (const part of parts) {
            if (part.startsWith("!")) {
                const bang = bangs[part.substring(1)];
                if (bang) {
                    selectedBang = bang;
                    continue;
                }
            }
            cleanParts.push(part);
        }

        const cleanQuery = cleanParts.join(" ");

        const url =
            cleanQuery === ""
                ? new URL(selectedBang).origin
                : selectedBang.replaceAll(
                      "{{{s}}}",
                      encodeURIComponent(cleanQuery).replaceAll("%2F", "/"),
                  );

        window.location.replace(url);
    }
} else {
    document.querySelector("#app").innerHTML = `
        <strong>${window.location.origin}/search?q=!ecosia+%s</strong>
        <p>Performs client-side bang redirects using last valid bang in search query, discarding all other valid bangs</p>
        <p>Uses <a href="https://duckduckgo.com/bangs" target="_blank">DuckDuckGo's bangs</a></p>
    `;
}
