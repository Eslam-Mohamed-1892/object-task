let elDakhlawiStore = [
    {
        name: "Wireless Mouse",
        price: 100,
        qty: 15
    },
    {
        name: "Wire Mouse",
        price: 45,
        qty: 17
    },
    {
        name: "Wireless Keybord",
        price: 150,
        qty: 14
    },
    {
        name: "Wire Keybord",
        price: 100,
        qty: 18
    },
]


function showItems() {
    console.clear()
    console.table(elDakhlawiStore)
}


function addToCart() {
    let wantToBuy = confirm("Do you want to buy?")
    if (wantToBuy == true) {
        let itemIndex = +prompt("Enter item index (0,1,2,3...)")
        let itemQty = +prompt("How many pieces you want?")

        let remainQty = elDakhlawiStore[itemIndex].qty - itemQty
        elDakhlawiStore[itemIndex].qty = remainQty
        showItems()

        let totalCost = elDakhlawiStore[itemIndex].price * itemQty

        if (itemQty >= 4) {
            let fourPiecesSale = elDakhlawiStore[itemIndex].price * 4
            console.log("Item name : " + elDakhlawiStore[itemIndex].name)
            console.log("Qty : " + itemQty)
            console.log("peice price is : " + elDakhlawiStore[itemIndex].price)
            let sale10 = (10 / 100) * fourPiecesSale
            console.log("sale up to 10% on 4 peices : " + sale10)
            console.log("The total cost before sale is : " + totalCost)
            totalCost = totalCost - sale10
            console.log("The total cost is : " + totalCost)

        }
        else {
            console.log("Item name : " + elDakhlawiStore[itemIndex].name)
            console.log("Qty : " + itemQty)
            console.log("peice price is : " + elDakhlawiStore[itemIndex].price)
            console.log("The total cost is : " + totalCost)
        }

    }
}