const API_URL = 'http://localhost:3000';

async function login() {
    const username =  document.getElementById('login_username').value;
    const password = document.getElementById('login_password').value;
    const role = document.getElementById('login_role').value;

    // WE want to call API HERE!
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify(
            {
                username: username,
                password: password
            }
        )
    })

    alert('login succes');

    if (role === 'customer') {
     window.location = 'customer.html';
    } else {
        window.location = 'admin.html';
    }
}


async function signup() {
    const username =  document.getElementById('signup_username').value;
    const password = document.getElementById('signup_password').value;

    // WE want to call API HERE!
    const response = await fetch(`${API_URL}/signup`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify(
            {
                username: username,
                password: password
            }
        )
    })

    alert('Signup succes');
    window.location = 'index.html';

}

async function loadProducts() {
    const response = await fetch(`${API_URL}/products`);
    const responseJson = await response.json();
    renderList(responseJson.data);

}

async function renderList(data) {
 const list = document.getElementById('list');

    if (!list) {
        return;
    }

    list.innerHTML = data.map((product) => {
        return `<div class ='product-card'>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <strong>${product.price}</strong>
        </div>`
    }).join('');
}


async function search() {
    const keyword = document.getElementById('keyword').value;
    const response = await fetch(`${API_URL}/search?keyword=${keyword}`);
    const responseJSON = await response.json();
    renderList(responseJSON.data);
}

loadProducts();


async function addProduct() {
    const name = document.getElementById('product_name').value;
    const price = document.getElementById('product_price').value;
    const description = document.getElementById('product_description').value;

    await fetch(`${API_URL}/add-product`, {
        method: 'POST',
                headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify(
            {
                name: name,
                price: price,
                description: description
            }
        )
    })

    alert('Product added sucessfully');
}