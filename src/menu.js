const menu = {
    colazioni: [
        { nome: "Cornetto al cioccolato", prezzo: "1.50" },
        { nome: "Cappuccino", prezzo: "2.00" },
        { nome: "Pancake", prezzo: "3.50" }
    ],
    bevande: [
        { nome: "Caffè", prezzo: "1.00" },
        { nome: "Succhi di frutta", prezzo: "2.50" },
        { nome: "Tè freddo", prezzo: "2.00" }
    ],
    snack: [
        { nome: "Tramezzino al prosciutto", prezzo: "3.00" },
        { nome: "Panino vegetariano", prezzo: "3.50" },
        { nome: "Patatine fritte", prezzo: "1.50" }
    ]
};

function displayFoodElement(foodArray){
    const menuElement = document.createElement("ul");

    foodArray.forEach(foodItem => {
        const foodElement = document.createElement("li");
        foodElement.textContent = `${foodItem.nome}: € ${foodItem.prezzo}`;
        menuElement.appendChild(foodElement);
    });
   
    return menuElement;
}

function displayCategoryFood(){
    const menuCategory = document.createElement("div");

    for(let foodCategory in menu) {
        const foodTitle = document.createElement("h1");
        foodTitle.textContent = foodCategory.charAt(0).toUpperCase() + foodCategory.slice(1);

        const menuFoodPrices = displayFoodElement(menu[foodCategory]);

        menuCategory.appendChild(foodTitle);
        menuCategory.appendChild(menuFoodPrices);
    }

    return menuCategory;
}


export function loadMenu(){
    const menuDiv = document.createElement("div");
    menuDiv.classList.add("menu");

    const foods = displayCategoryFood();

    menuDiv.append(foods);

    return menuDiv;
}