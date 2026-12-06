const scriptUrl = new URL(document.currentScript.src);
const resourceUrl = new URL("strings.xml", scriptUrl);
const main = document.querySelector(".main");

if (main) {
    const backButton = document.createElement("button");
    const homeUrl = new URL("../main.html", scriptUrl);

    backButton.type = "button";
    backButton.className = "back-button";
    backButton.dataset.string = "back_button";
    backButton.textContent = "BACK";
    backButton.setAttribute("aria-label", "Back");
    backButton.addEventListener("click", () => {
        if (window.history.length > 1) {
            window.history.back();
        } else if (window.location.href !== homeUrl.href) {
            window.location.assign(homeUrl.href);
        }
    });

    main.prepend(backButton);
}

fetch(resourceUrl)
    .then((response) => {
        if (!response.ok) {
            throw new Error(`Unable to load strings.xml: ${response.status}`);
        }
        return response.text();
    })
    .then((xmlText) => {
        const xml = new DOMParser().parseFromString(xmlText, "application/xml");
        if (xml.querySelector("parsererror")) {
            throw new Error("Unable to parse strings.xml");
        }

        const strings = new Map(
            Array.from(xml.querySelectorAll("string"), (entry) => [
                entry.getAttribute("name"),
                entry.textContent,
            ]),
        );

        document.querySelectorAll("[data-string]").forEach((element) => {
            const value = strings.get(element.dataset.string);
            if (value !== undefined) {
                element.textContent = value;
            }
        });
    })
    .catch((error) => console.warn(error));