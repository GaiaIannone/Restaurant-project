const hoursArray = [
    { giorno: "Lunedì", apertura: "09:00", chiusura: "18:00" },
    { giorno: "Martedì", apertura: "09:00", chiusura: "18:00" },
    { giorno: "Mercoledì", apertura: "09:00", chiusura: "18:00" },
    { giorno: "Giovedì", apertura: "09:00", chiusura: "18:00" },
    { giorno: "Venerdì", apertura: "09:00", chiusura: "18:00" },
    { giorno: "Sabato", apertura: "10:00", chiusura: "14:00" },
    { giorno: "Domenica", apertura: "Chiuso", chiusura: "Chiuso" }
];

function displayHours (){
    const hoursList = document.createElement("ul");

    hoursArray.forEach(orario => {
        const listItem = document.createElement("li");

        listItem.textContent = `
            ${orario.giorno}:
            ${orario.apertura} - ${orario.chiusura}
        `;

        hoursList.appendChild(listItem);
    });
    return hoursList;
}

export function loadHome() {
    const homeDiv = document.createElement("div");
    homeDiv.classList.add("home");

    const title = document.createElement("h1");
    title.textContent = "Beary's Breakfast Bar";

    const description = document.createElement("p");
    description.textContent = "Beary's has the best porridge! The atmosphere and customer" + 
        "service make you feel like you are sitting in the middle of the woods, eating like a bear!" + 
        "This is exactly the kind of place that I like to return to again and again.";

    const hours = document.createElement("h1");
    hours.textContent = "Hours";
    
    const openingHours = displayHours();

    const locationDiv = document.createElement("div");

    const location = document.createElement("h1");
    location.textContent = "Location";
    
    const address = document.createElement("p");
    address.textContent = "123 Drive, ForestVille, Maine"

    locationDiv.appendChild(location);
    locationDiv.appendChild(address);

    homeDiv.append(title, description, hours, openingHours, locationDiv);

    return homeDiv;
}