import { readFile, writeFile } from "node:fs/promises";

(async () => {
    const currentBangsString = await readFile("src/bangs.js", "utf-8");

    const response = await fetch("https://duckduckgo.com/bang.js");

    const json = await response.json();

    const newBangs = {};

    json.forEach((bang) => {
        if (!bang.u.startsWith("/")) newBangs[bang.t] = bang.u;
    });

    const newBangsString = `export const bangs = ${JSON.stringify(newBangs)}`;

    if (currentBangsString !== newBangsString) {
        await writeFile("src/bangs.js", newBangsString);

        const sw = await readFile("src/sw.js", "utf-8");

        const lines = sw.split("\n");

        lines[0] = `const VERSION = "${Date.now()}";`;

        await writeFile("src/sw.js", lines.join("\n"));
    }
})();
