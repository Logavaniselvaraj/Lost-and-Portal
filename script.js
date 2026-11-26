let items = [];
let editIndex = -1;

function addItem() {

    let itemName = document.getElementById("itemName").value;
    let category = document.getElementById("category").value;
    let location = document.getElementById("location").value;
    let status = document.getElementById("status").value;

    if (itemName === "" || category === "" || location === "") {
        alert("Please fill all fields");
        return;
    }

    let item = {
        itemName: itemName,
        category: category,
        location: location,
        status: status
    };

if (editIndex === -1) {
    items.push(item);
} else {
    items[editIndex] = item;
    editIndex = -1;
}
    displayItems();
localStorage.setItem("items", JSON.stringify(items));
    document.getElementById("itemName").value = "";
    document.getElementById("category").value = "";
    document.getElementById("location").value = "";

    alert("Item Added Successfully");
}

function displayItems() {

    let table = document.querySelector("#itemTable tbody");

    table.innerHTML = "";

    for (let i = 0; i < items.length; i++) {

        table.innerHTML += `
        <tr>
    <td>${items[i].itemName}</td>
    <td>${items[i].category}</td>
    <td>${items[i].location}</td>
    <td>${items[i].status}</td>
    <td>
        <button onclick="editItem(${i})">Edit</button>
        <button onclick="deleteItem(${i})">Delete</button>
    </td>
</tr>
        `;
    }
}
function deleteItem(index) {

    items.splice(index, 1);

    displayItems();
    localStorage.setItem("items", JSON.stringify(items));

}
function editItem(index) {

    document.getElementById("itemName").value = items[index].itemName;
    document.getElementById("category").value = items[index].category;
    document.getElementById("location").value = items[index].location;
    document.getElementById("status").value = items[index].status;

    editIndex = index;

}
window.onload = function () {

    let savedItems = localStorage.getItem("items");

    if (savedItems) {
        items = JSON.parse(savedItems);
        displayItems();
    }

}
function login() {

    let collegeId = document.getElementById("collegeId").value.trim();

    if (collegeId.endsWith("@drngpit.ac.in")) {

        localStorage.setItem("collegeId", collegeId);

        window.location.href = "index.html";

    } else {

        alert("Please enter a valid NGP College Email ID");

    }

}
window.onload = function () {

    let user = localStorage.getItem("collegeId");

    if (user) {
        document.getElementById("welcome").innerHTML = "Welcome, " + user;
    }

    let savedItems = localStorage.getItem("items");

    if (savedItems) {
        items = JSON.parse(savedItems);
        displayItems();
    }

}