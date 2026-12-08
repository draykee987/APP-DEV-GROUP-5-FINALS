const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const session = require('express-session');

const app = express();
app.use(express.json());
app.use(session({
    secret: "any-long-random-text",
    resave: false,
    saveUninitialized: false
}));

const db = mysql.createPool({
    host: "localhost",
    port: 3310,
    user: "root",
    password: "@Akosikarlos123",
    database: "CHEF_A"
});

app.get("/Chef_A", (req, res) => {
    res.send("Welcome to Chef A!");
});
app.get("/api/menu", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM MENU_ITEM");
        res.json(rows);
    } catch (error) {
        console.timeLog(error);
        res.status(500).send("Database error");
    }
});
app.post("/api/signup", async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;
        const hash = await bcrypt.hash(password, 10);
        
        await db.execute(
            "INSERT INTO CUSTOMER (CUS_ID, CUS_FNAME, CUS_LNAME, CUS_EMAIL, CUS_PASSWORD) VALUES ('', ?, ?, ?, ?)",
            [firstName, lastName, email, hash]
        );

        res.send("Account created");
    }   catch (error) {
        console.log(error);
        res.status(500).send("Signup failed");
    }
});
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const [rows] = await db.execute(
            "SELECT * FROM CUSTOMER WHERE CUS_EMAIL = ?", [email]
        );
        const user = rows[0];

        if (!user || !(await bcrypt.compare(password, user.CUS_PASSWORD))){
            return res.status(401).send("Wrong email or password");
        }

        req.session.user = { id: user.CUS_ID, role: user.CUS_ROLE};
        res.send("Logged in");
    }   catch (error) {
        console.log(error);
        res.status(500).send("Login failed");
    }
})
app.post("/api/orders", async (req, res) => {
    try {
        if (!req.session.user) {
            return res.status(401).send("Please log in");
        }
        const cusId = req.session.user.id;
        const { itemId, quantity } = req.body;

        const [items] = await db.execute(
            "SELECT * FROM MENU_ITEM WHERE ITEM_ID = ? AND ITEM_STATUS = 'Available'", [itemId]
        );
        if (!items[0] || !Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).send("Invalid order");
        }

        await db.execute(
            "INSERT INTO ORDERS (ORDER_ID, CUS_ID, ORDER_STATUS, ORDER_TYPE, DELIVERY_FEE) VALUES ('', ?, 'PENDING', 'Delivery', 50)", [cusId]
        );
        const [orders] = await db.execute(
            "SELECT ORDER_ID FROM ORDERS WHERE CUS_ID = ? ORDER BY ORDER_ID DESC LIMIT 1", [cusId]
        );
        const orderId = orders[0].ORDER_ID;

        await db.execute(
            "INSERT INTO ORDER_DETAIL (ORDER_DETAIL_ID, ORDER_ID, ITEM_ID, ORDER_QUANTITY, ORDER_PRICE) VALUES ('', ?, ?, ?, ?)",
            [orderId, itemId, quantity, items[0].ITEM_PRICE]
        );
        await db.execute(
            "INSERT INTO PAYMENT (PAYMENT_ID, ORDER_ID, PAYMENT_METHOD, PAYMENT_AMOUNT) VALUES ('', ?, 'Cash', 0)", [orderId]
        );

        res.send("Order placed: " + orderId);
    } catch (error) {
        console.log(error);
        res.status(500).send("Order failed");
    }
});
app.listen(3000, () => {
    console.log("Server is running at http://localhost:3000/Chef_A");
});

