// global varibal
let currentEditingRow = null;
let isedit = false;

// static data
const data = [
    { name: 'meet', email: 'meet@gmail.com', gender: 'male', hobbie: ['Dance', 'run', 'sing'], age: 24, state: 'Gujrat', city: 'surat' },
    { name: 'krisha', email: 'krisha@gmail.com', gender: 'female', hobbie: ['run', 'sing'], age: 20, state: 'Gujrat', city: 'vadodara' },
];

const tableBody = document.getElementById("tableBody");

// load data from static 
data.forEach(addStaticRow);

function addStaticRow(item) {
    const row = document.createElement("tr");
    const created = new Date().toLocaleString();

    row.innerHTML = `
        <td>${item.name}</td>
        <td>${item.email}</td>
        <td>${item.gender}</td>
        <td>${item.hobbie.join(", ")}</td>
        <td>${item.age}</td>
        <td>${item.state}</td>
        <td>${item.city}</td>
        <td>${created}</td>
        <td class="action1"></td>
        <td class="action2"></td>
    `;

    addButtons(row);
    tableBody.appendChild(row);
}

// add Butons (Delete + Edit)
function addButtons(row) {
    // del
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = () => row.remove();
    row.children[8].appendChild(delBtn);

    // edit
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => fillFormForEdit(row);
    row.children[9].appendChild(editBtn);
}

// city and state
const stateCityData = {
    "Gujrat": ["surat", "vadodara"],
    "Maharastra": ["Mumbai", "pune"],
    "Rajasthan": ["jeslmer", "jaipur", "udaipur"],
    "Uttarpardesh": ["Luknow", "Agra", "Varanasi"],
};

const stateSelect = document.getElementById("stateSelect");
const citySelect = document.getElementById("citySelect");

function populateStates() {
    for (const state in stateCityData) {
        const op = document.createElement("option");
        op.value = state;
        op.textContent = state;
        stateSelect.appendChild(op);
    }
}
populateStates();

function populateCities(state) {
    citySelect.innerHTML = `<option value="">Select City</option>`;
    if (stateCityData[state]) {
        stateCityData[state].forEach(city => {
            let op = document.createElement("option");
            op.value = city;
            op.textContent = city;
            citySelect.appendChild(op);
        });
    }
}

stateSelect.addEventListener("change", () => {
    populateCities(stateSelect.value);
});

// form submit
document.getElementById("dataForm").addEventListener("submit", function (e) {
    e.preventDefault();

    if (!validateForm()) {
        return;
    }

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const gender = document.querySelector("input[name='gender']:checked")?.value || "";
    const hobbies = [...document.querySelectorAll("input[type='checkbox']:checked")].map(h => h.value);
    const age = document.querySelector("input[name='Age']").value;
    const state = stateSelect.value;
    const city = citySelect.value;
    const createdTime = new Date().toLocaleString();

    if (isedit) {
        // update old row
        currentEditingRow.children[0].textContent = name;
        currentEditingRow.children[1].textContent = email;
        currentEditingRow.children[2].textContent = gender;
        currentEditingRow.children[3].textContent = hobbies.join(", ");
        currentEditingRow.children[4].textContent = age;
        currentEditingRow.children[5].textContent = state;
        currentEditingRow.children[6].textContent = city;

        this.querySelector("input[type='submit']").value = "Submit";
        isedit = false;
        currentEditingRow = null;

    } else {
        // add new row
        const newRow = document.createElement("tr");
        newRow.innerHTML = `
            <td>${name}</td>
            <td>${email}</td>
            <td>${gender}</td>
            <td>${hobbies.join(", ")}</td>
            <td>${age}</td>
            <td>${state}</td>
            <td>${city}</td>
            <td>${createdTime}</td>
            <td class="action1"></td>
            <td class="action2"></td>
        `;
        addButtons(newRow);
        tableBody.appendChild(newRow);
    }

    this.reset();
});

// function for edit
function fillFormForEdit(row) {
    isedit = true;
    currentEditingRow = row;

    document.getElementById("name").value = row.children[0].textContent;
    document.getElementById("email").value = row.children[1].textContent;

    let gender = row.children[2].textContent.trim().toLowerCase();
    document.querySelector(`input[name='gender'][value='${gender}']`).checked = true;

    // Hobbies 
    let hobbies = row.children[3].textContent.split(",").map(h => h.trim().toLowerCase());

    document.querySelectorAll("input[type='checkbox']").forEach(ch => {
        let val = ch.value.toLowerCase();
        ch.checked = hobbies.some(h => h.includes(val));
    });

    //age

    document.querySelector("input[name='Age']").value = row.children[4].textContent;



    // state + city reload
    stateSelect.value = row.children[5].textContent;
    populateCities(stateSelect.value);
    citySelect.value = row.children[6].textContent;

    // Update button fix
    let btn = document.querySelector("button[type='submit']") || document.querySelector("input[type='submit']");
    if (btn.tagName === "BUTTON") btn.textContent = "Update";
    else btn.value = "Update";
}


function validateForm() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let gender = document.querySelector("input[name='gender']:checked");
    let hobbies = document.querySelectorAll("input[type='checkbox']:checked");
    let age = document.querySelector("input[name='Age']").value.trim();
    let state = document.getElementById("stateSelect").value;
    let city = document.getElementById("citySelect").value;

    // name
    if (name === "") {
        alert("Please enter your name");
        return false;
    }
    // email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "" || !emailPattern.test(email)) {
        alert("Please enter a valid email address");
        return false;
    }
    // gender
    if (!gender) {
        alert("Please select gender");
        return false;
    }
    // hobbies
    if (hobbies.length === 0) {
        alert("Please select at least one hobby");
        return false;
    }

    // age
    if (age === "" || age <= 0) {
        alert("Please enter a valid age");
        return false;
    }

    // state
    if (state === "") {
        alert("Please select a state");
        return false;
    }

    // city
    if (city === "") {
        alert("Please select a city");
        return false;
    }

    return true;
}


// search function

document.getElementById("searchBox").addEventListener("input", function () {
    let keyword = this.value.toLowerCase();
    let suggestionBox = document.getElementById("suggestionBox");
    suggestionBox.innerHTML = "";

    if (keyword === "") return; // nothing to show

    // get all table rows except header
    let rows = document.querySelectorAll("#myTable tbody tr");

    rows.forEach(row => {
        let name = row.children[0].textContent.toLowerCase();

        // show names that start with what user typed
        if (name.startsWith(keyword)) {
            let div = document.createElement("div");
            div.className = "suggestion-item";
            div.textContent = row.children[0].textContent;
            suggestionBox.appendChild(div);
        }
    });
});


// sort by name 

document.getElementById("sortSelect").addEventListener("change", function () {
    let order = this.value;
    let tbody = document.querySelector("#myTable tbody");
    let rows = Array.from(tbody.querySelectorAll("tr"));

    if (order === "") return; // no sorting selected

    rows.sort(function (a, b) {
        let nameA = a.children[0].textContent.toLowerCase();
        let nameB = b.children[0].textContent.toLowerCase();

        if (order === "asc") {
            return nameA.localeCompare(nameB);
        }
        else {
            return nameB.localeCompare(nameA);
        }
    });

    // append sorted row on back in to table
    rows.forEach(row => tbody.appendChild(row));
});
