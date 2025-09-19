const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");

let totalPrice = 0;

// Function to update the total price
function updateTotalPrice(amount) {
	totalPrice += amount;
	totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove an item
function removeItem(event) {
	const item = event.target.closest("li");
	const price = parseFloat(item.dataset.price);
	updateTotalPrice(-price);
	item.remove();
}

//Pre Total Price
function preTotalPrice() {
	//calculate the total
	//reset the total price
	totalPrice = 0;
	//get the prices
	const listPriceTags = document.getElementsByClassName("cart-item");
	//convert HTMLCollection to arrays
	const listPriceArray = Array.from(listPriceTags);
	//update the price
	listPriceArray.forEach((price) => {
		//get and convert the price to number
		const getPrice = parseFloat(price.dataset.price);
		updateTotalPrice(getPrice);
	});
}

//add item to the list
addProductButton.addEventListener("click", function () {
	//check empty inputs
	//edge case
	if (
		!productNameInput.value ||
		!productPriceInput.value ||
		isNaN(productPriceInput.value)
	) {
		alert("Product or Price is empty/invalid");
		return;
	}

	//create element
	const li = document.createElement("li");
	const spanProduct = document.createElement("span");
	const spanPrice = document.createElement("span");
	const removeButton = document.createElement("button");
	const spanQuantity = document.createElement("input");

	//attributes
	spanQuantity.setAttribute("type", "number");
	spanQuantity.setAttribute("min", "1");
	spanQuantity.setAttribute("value", "1");

	//add classes
	spanPrice.classList.add("price");
	spanProduct.classList.add("product");
	li.classList.add("cart-item");
	removeButton.classList.add("trash");
	spanQuantity.classList.add("quantity");

	//set values
	spanPrice.textContent = productPriceInput.value;
	spanProduct.textContent = productNameInput.value;
	li.setAttribute("data-price", productPriceInput.value);
	removeButton.textContent = "🗑️";

	//append li
	li.appendChild(spanProduct);
	li.appendChild(spanPrice);
	li.appendChild(spanQuantity);
	li.appendChild(removeButton);
	cart.appendChild(li);

	// //calculate the total
	// //reset the total price
	// totalPrice = 0;
	// //get the prices
	// const listPriceTags = document.getElementsByClassName("cart-item");
	// //convert HTMLCollection to arrays
	// const listPriceArray = Array.from(listPriceTags);
	// //update the price
	// listPriceArray.forEach((price) => {
	// 	//get and convert the price to number
	// 	const getPrice = parseFloat(price.dataset.price);
	// 	updateTotalPrice(getPrice);
	// });

	preTotalPrice();
});

cart.addEventListener("click", (event) => {
	//remove items
	if (event.target.classList.contains("trash")) {
		removeItem(event);
	}

	edit;
});
