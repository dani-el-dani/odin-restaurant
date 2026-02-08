export default function homePage(){

    const homeContent = document.createElement("div")
    const hometitle = document.createElement("h1")
    hometitle.textContent = "Empire Burger"
    const homeParagraph = document.createElement("p")
    homeParagraph.textContent = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit!"
    homeContent.appendChild(hometitle)
    homeContent.appendChild(homeParagraph)
    return homeContent
}