import homePage from "./home.js"
import aboutPage from './about.js'
import menuPage from './menu.js'
import "./styles.css"

const content = document.querySelector("#content")
const tabButtons = document.querySelectorAll(".btn")

tabButtons.forEach(button => {
    button.addEventListener('click', () =>{
        content.innerHTML = ""
        const page = button.dataset.page
        if(page === 'home'){
            content.appendChild(homePage())
        } 
        else if(page === 'about'){
            content.appendChild(aboutPage())
        } 
        else{
            content.appendChild(menuPage())
        }
    })
})

content.appendChild(homePage())