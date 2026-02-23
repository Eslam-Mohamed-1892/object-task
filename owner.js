let elDakhlawiStore = [
    {
        name: "Wireless Mouse",
        price: 100,
        qty: 9
    },
    {
        name: "Wire Mouse",
        price: 45,
        qty: 6
    },
    {
        name: "Wireless Keybord",
        price: 150,
        qty: 11
    },
    {
        name: "Wire Keybord",
        price: 100,
        qty: 4
    },
]

function showItems() {
    console.clear()
    console.table(elDakhlawiStore)
}


function addNewItem() {
    let newItem = {
        name: prompt("Enter the item name"),
        price: +prompt("Enter the item price"),
        qty: +prompt("Enter the item qty"),
    };
    elDakhlawiStore.push(newItem)
    showItems()
}

function removeItem() {
    let itemIndex = +prompt("Enter the index of the item that you want to remove (0,1,2,3....)")
    elDakhlawiStore.splice(itemIndex, 1)
    showItems()
}

function updateItem() {
    let wantToUpdate = confirm("Do you want to update any thing ?")
    if (wantToUpdate == true) {
        let itemIndex = +prompt("Enter the item index (0,1,2,3....)")
        let identifiedUpdate = prompt("What do you want to update (name/price or qty)")
        let newValue = prompt("Enter the new value")
        if (identifiedUpdate == "price" || identifiedUpdate == "qty") {
            let makeSure = confirm("Are you sure from you desion")
            if (makeSure == true) {

                elDakhlawiStore[itemIndex][identifiedUpdate] = +newValue
            }
        }
        else {
            let makeSure = confirm("Are you sure from you desion")

            if (makeSure == true) {

                elDakhlawiStore[itemIndex][identifiedUpdate] = newValue
            }
        }
    }
    alert("Done! Item updated successfully.");
    showItems();
}