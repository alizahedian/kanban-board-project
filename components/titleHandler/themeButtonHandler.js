import moonIcon from "./moonIcon.js";
import sunIcon from "./sunIcon.js";

export default function themeButtonHandler(button){
    document.documentElement.classList.toggle("dark");
    document.documentElement.classList.toggle("light");

    const theme = document.documentElement.classList;
    if(theme.length != 1){
        document.documentElement.removeAttribute("class");
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if(prefersDark){
            document.documentElement.setAttribute("class", "dark");
        }
        if(!prefersDark){
            document.documentElement.setAttribute("class", "light");
        }
    }

    let newTheme = document.documentElement.classList;
    button.innerHTML = "";
    if(newTheme[0] == "light"){
        button.insertAdjacentHTML("beforeend", sunIcon());
        localStorage.setItem("kanban-theme", newTheme[0]);
    }

    if(newTheme[0] == "dark"){
        button.insertAdjacentHTML("beforeend", moonIcon());
        localStorage.setItem("kanban-theme", newTheme[0]);
    }
}