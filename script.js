var ProductNameInput = document.getElementById("productName");
var ProductPriceInput = document.getElementById("productPrice");
var ProductCategoryInput = document.getElementById("productCategory");
var ProductDescriptionInput = document.getElementById("productDescription");
var ProductTableBody = document.getElementById("productTableBody");
var searchInput = document.getElementById("searchInput");
var addBtn = document.querySelector('button[onclick="addProduct()"]');
var updateBtn = document.querySelector('button[onclick="saveUpdatedProduct()"]');

var productscointainer = [];
var currentProductIndex = -1;

if (localStorage.getItem("crud1Products") != null) {
    productscointainer = JSON.parse(localStorage.getItem("crud1Products"));
}

function addProduct() {
    if (ProductNameInput.value.trim() == "") {
        alert("Please enter product name");
        return;
    }

    if (
        ProductPriceInput.value.trim() == "" ||
        isNaN(ProductPriceInput.value) ||
        Number(ProductPriceInput.value) < 0
    ) {
        alert("Please enter a valid product price");
        return;
    }

    if (ProductCategoryInput.value.trim() == "") {
        alert("Please enter product category");
        return;
    }

    var product = {
        name: ProductNameInput.value.trim(),
        price: ProductPriceInput.value,
        category: ProductCategoryInput.value.trim(),
        description: ProductDescriptionInput.value.trim()
    };

    productscointainer.push(product);
    saveProducts();
    displaydata();
    clearForm();
}

function displaydata() {
    ProductTableBody.innerHTML = "";

    for (var i = 0; i < productscointainer.length; i++) {
        var product = productscointainer[i];
        var searchTerm = searchInput.value.toLowerCase();

        if (
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        ) {
            var row = document.createElement("tr");

            row.insertCell().textContent = product.name;
            row.insertCell().textContent = "$" + product.price;
            row.insertCell().textContent = product.category;
            row.insertCell().textContent = product.description;

            var actionsCell = row.insertCell();
            var editButton = document.createElement("button");
            editButton.className = "btn btn-outline-warning btn-sm me-2";
            editButton.textContent = "Update";
            editButton.onclick = function (productIndex) {
                return function () {
                    updateProduct(productIndex);
                };
            }(i);

            var deleteButton = document.createElement("button");
            deleteButton.className = "btn btn-outline-danger btn-sm";
            deleteButton.textContent = "Delete";
            deleteButton.onclick = function (productIndex) {
                return function () {
                    deleteProduct(productIndex);
                };
            }(i);

            actionsCell.appendChild(editButton);
            actionsCell.appendChild(deleteButton);
            ProductTableBody.appendChild(row);
        }
    }
}

function deleteProduct(elementNumber) {
    productscointainer.splice(elementNumber, 1);

    if (currentProductIndex == elementNumber) {
        clearForm();
    } else if (currentProductIndex > elementNumber) {
        currentProductIndex--;
    }

    saveProducts();
    displaydata();
}

function updateProduct(elementNumber) {
    currentProductIndex = elementNumber;

    ProductNameInput.value = productscointainer[elementNumber].name;
    ProductPriceInput.value = productscointainer[elementNumber].price;
    ProductCategoryInput.value = productscointainer[elementNumber].category;
    ProductDescriptionInput.value = productscointainer[elementNumber].description;

    addBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");
    document.getElementById("add-product").scrollIntoView({ behavior: "smooth" });
}

function saveUpdatedProduct() {
    if (currentProductIndex == -1) {
        return;
    }

    if (ProductNameInput.value.trim() == "") {
        alert("Please enter product name");
        return;
    }

    if (
        ProductPriceInput.value.trim() == "" ||
        isNaN(ProductPriceInput.value) ||
        Number(ProductPriceInput.value) < 0
    ) {
        alert("Please enter a valid product price");
        return;
    }

    if (ProductCategoryInput.value.trim() == "") {
        alert("Please enter product category");
        return;
    }

    var product = {
        name: ProductNameInput.value.trim(),
        price: ProductPriceInput.value,
        category: ProductCategoryInput.value.trim(),
        description: ProductDescriptionInput.value.trim()
    };

    productscointainer[currentProductIndex] = product;
    saveProducts();
    displaydata();
    clearForm();
}

function clearForm() {
    ProductNameInput.value = "";
    ProductPriceInput.value = "";
    ProductCategoryInput.value = "";
    ProductDescriptionInput.value = "";
    currentProductIndex = -1;

    addBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");
}

function searchProducts() {
    displaydata();
}

function saveProducts() {
    localStorage.setItem("crud1Products", JSON.stringify(productscointainer));
}

displaydata();