const contactsArray = [
    {name: "Mama Bear", role: "Chef", telephone: "555-555-5554", email: "totallyRealEmail@notFake.com"},
    {name: "Papa Bear", role: "Manager", telephone: "555-555-5555", email: "perfectlyRealEmail@notFake.com"},
    {name: "Baby Bear", role: "Waiter", telephone: "555-555-5556", email: "totallyRealEmail@notFake.com"},
];

function displayContacts(){
    const list = document.createElement("ul");
    list.classList.add("contact-list");

    contactsArray.forEach(contact => {
        const contactElement = document.createElement("li");
        contactElement.innerHTML = ` ${contact.name} <br>
                                    Role: ${contact.role} <br>
                                    Telephone: ${contact.telephone} <br>
                                    E-mail: ${contact.email} <br>
                                `;
        list.appendChild(contactElement);
    });

    return list;
}

export function loadContact(){
    const contactsDiv = document.createElement("div");
    contactsDiv.classList.add("contacts");

    const contactUs = document.createElement("h1");
    contactUs.textContent = "Contact Us";

    const contactList = displayContacts();

    contactsDiv.append(contactUs, contactList);

    return contactsDiv;
}