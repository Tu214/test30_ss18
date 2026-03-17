let products = [];

let productForm = document.getElementById("product-form");
let productCode = document.getElementById("product-code");
let productName = document.getElementById("product-name");
let productPrice = document.getElementById("product-price");

let productBody = document.getElementById("product-tbody");

productForm.addEventListener("submit", function (e) {
    e.preventDefault();
    
    let newProduct = {
        id: productCode.value,
        name: productName.value,
        price: productPrice.value
    };
    
    products.push(newProduct);
    renderProduct();
    
    productForm.reset(); 
});

function renderProduct() {
    productBody.innerHTML = "";
    
    products.forEach((item, index) => {
        productBody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.price}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editProduct(${index})">Sửa</button>
                    <button class="btn-delete" onclick="deleteProduct(${index})">Xóa</button>
                </div>
            </td>
        </tr>
        `;
    });
}