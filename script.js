// 1. Store menu items in objects
const menu = [
  { id: 1, name: "Pizza", price: 12, category: "Main Course" },
  { id: 2, name: "Burger", price: 8, category: "Fast Food" },
  { id: 3, name: "Pasta", price: 10, category: "Main Course" },
  { id: 4, name: "Fries", price: 5, category: "Snacks" },
  { id: 5, name: "Ice Cream", price: 4, category: "Dessert" }
];

// Cart array
let cart = [];

// 2. Display menu using object destructuring
const menuDiv = document.getElementById("menuList");

menu.forEach(item => {
  const { name, price } = item; // Destructuring

  const div = document.createElement("div");
  div.className = "menu-item";
  div.innerHTML = `
    <strong>${name}</strong><br>
    Price: $${price}<br>
    <button onclick="addToCart(${item.id})">Add to Cart</button>
  `;
  menuDiv.appendChild(div);
});

// 3. Add item to cart using spread operator
function addToCart(id) {
  const selectedItem = menu.find(item => item.id === id);
  if (selectedItem) {
    cart = [...cart, selectedItem]; // Spread operator to copy and add
    alert(`${selectedItem.name} added to cart!`);
  }
}

// 4. Function to calculate total bill using rest parameter
function calculateBill(...items) {
  return items.reduce((total, item) => total + item.price, 0);
}

// 6. Simulate a customer (with missing optional contact)
const customer = {
  name: "John Doe",
  contact: {
    // email is missing
    phone: "123-456-7890"
  }
};

// 5. Show final bill using template literals and optional chaining
function showBill() {
  if (cart.length === 0) {
    document.getElementById("bill").textContent = "🛒 Your cart is empty!";
    return;
  }

  let billDetails = `🧾 Final Bill for ${customer.name}\n`;
  billDetails += `📞 Phone: ${customer.contact?.phone || "N/A"}\n`;
  billDetails += `📧 Email: ${customer.contact?.email || "Not Provided"}\n`;
  billDetails += `-------------------------\n`;

  cart.forEach((item, index) => {
    billDetails += `${index + 1}. ${item.name} - $${item.price}\n`;
  });

  const total = calculateBill(...cart); // rest parameter used here
  billDetails += `-------------------------\n`;
  billDetails += `💰 Total: $${total}`;

  document.getElementById("bill").textContent = billDetails;
}
