import "./styles.css";
import {loadHome} from "./home.js";
import {loadMenu} from "./menu.js";
import {loadContact} from "./contact.js";

const content = document.getElementById("content");

const homeButton = document.querySelector("button:nth-child(1)");
const menuButton = document.querySelector("button:nth-child(2)");
const contactButton = document.querySelector("button:nth-child(3)");

function loadPage(page){
    content.innerHTML="";
    let pageContent;

    if(page === "home"){
        pageContent = loadHome();
        homeButton.classList.add("clicked");
        menuButton.classList.remove("clicked");
        contactButton.classList.remove("clicked");
    } else if (page === "menu"){
        pageContent = loadMenu();
        menuButton.classList.add("clicked");
        contactButton.classList.remove("clicked");
        homeButton.classList.remove("clicked");
    } else if(page ==="contact"){
        pageContent = loadContact();
        contactButton.classList.add("clicked");
        menuButton.classList.remove("clicked");
        homeButton.classList.remove("clicked");
    }
       

    content.appendChild(pageContent);
}

homeButton.addEventListener('click', () => loadPage('home'));
menuButton.addEventListener('click', () => loadPage('menu'));
contactButton.addEventListener('click', () => loadPage('contact'));

loadPage("home");