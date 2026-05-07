const friends = [];

const nameInput = document.getElementById("nameInput");
const addButton = document.getElementById("addButton");
const deleteButton = document.getElementById("deleteButton");
const organizeButton = document.getElementById("organizeButton");
const friendList = document.getElementById("friendList");
const message = document.getElementById("message");
const friendCount = document.getElementById("friendCount");

addButton.addEventListener("click", addFriend);
organizeButton.addEventListener("click", organizelist);
deleteButton.addEventListener("click", deleteFriend);

// Functionality to add friends with the Enter key as well instead of just clicking the button.
nameInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        addFriend();
    }
});

// functionality to delete any friend from the list by either clicking on the friends name or by clicking a delete button next to the friends name.
friendList.addEventListener("click", function(event) {
    if (event.target.tagName === "LI") {
        const index = Array.from(friendList.children).indexOf(event.target);
        friends.splice(index, 1);
        updateList();
        message.textContent = "Kaveri poistettu listalta.";
    } else if (event.target.tagName === "BUTTON") {
        const index = Array.from(friendList.children).indexOf(event.target.parentElement);
        friends.splice(index, 1);
        updateList();
        message.textContent = "Kaveri poistettu listalta.";
    }
});

updateList();


function addFriend() {
    const name = nameInput.value.trim();

    if (name === "") {
        message.textContent = "Kirjoita ensin kaverin nimi.";
        return;
    }

    if (friends.length >= 10) {
        message.textContent = "Lista on täynnä. Kymmenen kaveria on jo lisätty.";
        return;
    }

    friends.push(name);

    updateList();

    nameInput.value = "";
    message.textContent = "Kaveri lisätty listalle.";

    if (friends.length === 10) {
        message.textContent = "Lista on valmis. Olet lisännyt 10 kaveria.";
        addButton.disabled = true;
        nameInput.disabled = true;
    }
}

function deleteFriend() {
    if (friends.length === 0) {
        message.textContent = "Ei kavereita poistettavaksi.";
        return;
    }

    friends.pop();
    updateList();
    message.textContent = "Kaveri poistettu listalta.";

    if (friends.length < 10) {
        addButton.disabled = false;
        nameInput.disabled = false;
    }
}

function organizelist() {
    friends.sort();
    updateList();
    message.textContent = "Kaverit järjestetty aakkosjärjestykseen.";
}

function updateList() {
    friendList.innerHTML = "";

    for (let i = 0; i < friends.length; i++) {
        const listItem = document.createElement("li");
        listItem.textContent = `${i + 1}. ${friends[i]}`;
        friendList.appendChild(listItem);
    }

    friendCount.textContent = friends.length;
}