
export default function aboutPage(){
    const aboutContent = document.createElement("div")

    const aboutTitle = document.createElement('h1')
    aboutTitle.textContent = "About Us"
    
    aboutContent.appendChild(aboutTitle)
    aboutContent.appendChild(createSubtitle("Our Staff"))
    aboutContent.appendChild(createDescription("Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit!"))
    aboutContent.appendChild(createSubtitle("Our Mission"))
    aboutContent.appendChild(createDescription("Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit!"))
    
    return aboutContent
}

function createSubtitle(title){
    const subTitle = document.createElement('h2')
    subTitle.textContent = title
    return subTitle
}

function createDescription(text){
    const description = document.createElement('p')
    description.textContent=text
    return description
}