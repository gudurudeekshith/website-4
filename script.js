let todos = JSON.parse(localStorage.getItem("todos")) || [];

function showTodos() {
    let list = document.getElementById("todoList");
    list.innerHTML = "";

    todos.forEach(t => {
        let li = document.createElement("li");
        li.textContent = t;
        list.appendChild(li);
    });
}

function addTodo() {
    let input = document.getElementById("todoInput");
    let text = input.value.trim();

    if (text === "") return;

    todos.push(text);
    localStorage.setItem("todos", JSON.stringify(todos));

    input.value = "";
    showTodos();
}

const products = [
    { name: "Headphones", price: 300 },
    { name: "Shoes", price: 800 },
    { name: "Watch", price: 1200 },
    { name: "Bag", price: 450 }
];

function showProducts(list) {
    let container = document.getElementById("productList");
    container.innerHTML = "";

    list.forEach(p => {
        let div = document.createElement("div");
        div.className = "product";
        div.textContent = p.name + " - ₹" + p.price;
        container.appendChild(div);
    });
}

function filterProducts() {
    let value = document.getElementById("filter").value;

    if (value === "low") {
        showProducts(products.filter(p => p.price < 500));
    } else if (value === "high") {
        showProducts(products.filter(p => p.price >= 500));
    } else {
        showProducts(products);
    }
}

showTodos();
showProducts(products);