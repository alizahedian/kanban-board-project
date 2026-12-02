import loadCss from "../loadcssfunction/LoadCssFunction.js";
import moonIcon from "./moonIcon.js";
import sunIcon from "./sunIcon.js";

export default function titleHandler() {
    loadCss(new URL("./titleHandler.css", import.meta.url));
    const savedTheme = localStorage.getItem('kanban-theme');
    let icon;
    if(savedTheme){
        switch (savedTheme) {
            case 'light':
                icon = sunIcon();
                break;

            case 'dark' :
                icon = moonIcon();
                break;
        
            default:
                break;
        }
    }

    if(!savedTheme){
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        icon = sunIcon();

        if(prefersDark){
            icon = moonIcon();
        }
    }

    return `
        <section id="title-handler">
            <h1 class="main-title">تخته کانبان</h1>
            <button class="theme-button">${icon}</button>
        </section>`
    ;
}