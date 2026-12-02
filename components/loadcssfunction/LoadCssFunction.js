const loadedStyles = new Set();

export default function loadCss(url) {
    if (loadedStyles.has(url.href)) return;

    loadedStyles.add(url.href);

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url.href;

    document.head.append(link);
}