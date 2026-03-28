const express = require('express');
const cors = require('cors');
const sql = require('mssql');

const config = {
    user: "todo_user",
    password: "prabh123",
    server: "localhost",
    database: "ecommerce_db",
    options: {
        trustServerCertificate: true
    }
}

const app = express();

// It tells backend for any incoming request it wil be of type json
app.use(express.json());

// Request is coming from different port number (5500 if using liver server extension )
app.use(cors());


app.get('/', function(request, response) {
    response.send('Succesfully Connected to Backend');
})


app.post('/login', async function (request, response) {
    const db = await sql.connect(config);
    const username = request.body.username;
    const password = request.body.password;

    const result = 
    await db.request()
    .input('username', sql.VarChar, username)
    .input('password', sql.VarChar, password)
    .query('SELECT * FROM users WHERE username=@username AND password=@password');

    if (result.recordset.length === 0) {
        return response.status(401).json({
            message: "Invalid Credentials"
        })
    }

    console.log('User logged in');

    return response.json({
        data: result.recordset[0]
    })
})


app.post('/signup', async function(request, response) {
    const db = await sql.connect(config);

    const username = request.body.username;
    const password = request.body.password;
    await db.request()
    .input('username', sql.VarChar, username)
    .input('password', sql.VarChar, password)
    .query('INSERT INTO users (username, password) VALUES (@username, @password)');

    console.log('User created');

    return response.json({
        message: "Signed up succesfully"
    })
})

app.get('/products', async function(request, response) {
        const db = await sql.connect(config);
        const result = await db.query('SELECT * FROM products');
        return response.json({
            data: result.recordset
        })
})

app.post('/add-product', async function (request, response) {
    const db = await sql.connect(config);
    const name = request.body.name;
    const description = request.body.description;
    const price = request.body.price;

    await db.request()
    .input('name', sql.VarChar, name)
    .input('price', sql.VarChar, price)
    .input('description', sql.VarChar, description)
    .query('INSERT INTO products (name, price, description) VALUES(@name, @price, @description)');

    response.json({
        message: "product added succesfully"
    })
})

app.get('/search', async function (request, response) {
    const keyword = request.query.keyword;
    const db = await sql.connect(config);

    const result = await db.request()
    .input('keyword', sql.VarChar, `%${keyword}%`)
    .query('SELECT * FROM products WHERE name LIKE @keyword');

    if (result) {
        return response.json({
            data: result.recordset
        })
    }

})

app.listen(3000, function() {
    console.log('Running backend on port: 3000');
})