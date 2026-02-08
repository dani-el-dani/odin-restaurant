const foods = [
    {
        title: "Normal Burger",
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit!"
    },
    {
        title: "Double Burger",
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit!"
    },
    {
        title: "cheese Burger",
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt voluptate ipsam quam debitis sit suscipit!"
    }
]

export default function menuPage(){
    const menuContent = document.createElement("div")

    const menuTitle = document.createElement('h1')
    menuTitle.textContent = "Our Menu"

    const menuItemsList = document.createElement('ul')

    foods.forEach(food => {
        menuItemsList.appendChild(createMenuItem(food.title, food.description))
    })
    
    menuContent.appendChild(menuTitle)
    menuContent.appendChild(menuItemsList)

    return menuContent
}

function createMenuItem(title, description){
    const itemTitle = document.createElement('h2')
    const itemDescription = document.createElement('p')

    itemTitle.textContent = title
    itemDescription.textContent = description

    const menuItem = document.createElement('li')
    menuItem.appendChild(itemTitle)
    menuItem.appendChild(itemDescription)

    return menuItem 
}
