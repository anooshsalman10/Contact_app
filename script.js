
// selecting elements
let nameInput = document.getElementById("nameInput");
let phoneInput = document.getElementById("phoneInput");
let emailInput = document.getElementById("emailInput");
let addButton = document.getElementById("addButton");
let contactList = document.getElementById("contactList");

//loading local storage
let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

//render contacts
renderContact();

// add feature
addButton.addEventListener("click", updateUI);

function updateUI() {
    let nameInput1 = nameInput.value.trim();
    if (nameInput1 == "") {
        alert("enter a contact first!");
        return;
    }

    let contact = {
        id: Date.now(),
        name: nameInput1,
        phone: phoneInput.value.trim(),
        email: emailInput.value.trim()
    }

    contacts.push(contact);

    saveContact();
    renderContact();


}

// saveContact function
function saveContact() {
    localStorage.setItem("contacts", JSON.stringify(contacts));
}

//renderContact function
function renderContact() {
    contactList.innerHTML = "";
    contacts.forEach(contact => {
        let contact_List = document.createElement("li");
        let span = document.createElement("span");
        span.textContent = `${contact.name}- ${contact.phone}- ${contact.email}`;
        contact_List.appendChild(span);

        //edit button create
    let editButton = document.createElement("button");
    editButton.innerText = "edit";

    // edit logic

    editButton.addEventListener("click", () => {
        let newName = prompt("edit Name:", contact.name);
        if (newName !== null && newName.trim() !== "") {
            contact.name = newName.trim();
        }

        let newPhone = prompt("edit Phone:", contact.phone);
        if (newPhone !== null && newPhone.trim() !== "") {
            contact.phone = newPhone.trim();
        }

        let newEmail = prompt("edit Email:", contact.email);
        if (newEmail !== null && newEmail.trim() !== "") {
            contact.email = newEmail.trim();
        }
        saveContact();
        renderContact();
    });

    // delete button create
    let deleteButton = document.createElement("button");
    deleteButton.innerText = "delete"

    // delete logic

    deleteButton.addEventListener("click", () => {
       contacts = contacts.filter(c => c.id !== contact.id);
        saveContact();
        renderContact();
    })
    // append buttons in ul(contactList);
    contact_List.appendChild(editButton);
    contact_List.appendChild(deleteButton);
    contactList.appendChild(contact_List);
    });

}





