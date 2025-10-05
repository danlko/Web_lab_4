import {
    EDIT_BUTTON_PREFIX,
    addItemToPage,
    clearInputs,
    renderItemsList,
    getInputValues,
} from "./dom_util.js";

const submitButton = document.getElementById("submit_button");
const imgInput = document.getElementById("img_input");
const preview = document.getElementById("preview");

let shoes = [];
let editingShoe = null; 

imgInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            preview.src = e.target.result;
            preview.style.display = "block";
        };
        reader.readAsDataURL(file);
    }
});

const onRemoveItem = (id) => {
    shoes = shoes.filter((shoe) => shoe.id !== id);
    renderItemsList(shoes, onEditItem, onRemoveItem);
};

const onEditItem = (e) => {
    const id = e.target.id.replace(EDIT_BUTTON_PREFIX, "");
    const shoe = shoes.find((s) => s.id === id);
    if (!shoe) return;

    editingShoe = shoe;

    document.getElementById("title_input").value = shoe.name;
    document.getElementById("size_input").value = shoe.size;
    document.getElementById("color_input").value = shoe.color;
    document.getElementById("price_input").value = shoe.price;
    preview.src = shoe.image;
    preview.style.display = "block";

    submitButton.textContent = "Update Shoe";
};

const onSubmit = (event) => {
    event.preventDefault();
    const newValues = getInputValues();

    if (!newValues.name) {
        alert("Please fill in name field!");
        return;
    }

    if (!newValues.size) {
        alert("Please fill in size field!");
        return;
    }

    if (!newValues.color) {
        alert("Please fill in color field!");
        return;
    }

    if (!newValues.price) {
        alert("Please fill in price field!");
        return;
    }

    if (!newValues.image || newValues.image === "") {
        alert("Please select an image!");
        return;
    }

    if (editingShoe) {
        Object.assign(editingShoe, newValues);
        editingShoe = null;
        submitButton.textContent = "Submit";
    } else {
        shoes.push({ id: Date.now().toString(), ...newValues });
    }

    clearInputs();
    renderItemsList(shoes, onEditItem, onRemoveItem);
};

submitButton.addEventListener("click", onSubmit);
renderItemsList(shoes, onEditItem, onRemoveItem);
