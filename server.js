const express = require("express");
const app = express();
const mysql = require("mysql2/promise");

const db = mysql.createPool({
    host: "localhost",
    port: 3310,
    user: "root",
    password: "YOUR_DATABASE_PASSWORD",
    database:"CHEF_A"
});

app.use(express.json());
app.use(express.static(__dirname));

app.get("/menu", async (req, res) => {
    const [menu] = await db.query("SELECT * FROM MENU_ITEM");
    res.json(menu);
});

app.post("/signup", async (req, res) => {
    const { firstName, lastName, email, password } = req.body;

    await db.execute(
        "INSERT INTO CUSTOMER (CUS_ID, CUS_FNAME, CUS_LNAME, CUS_EMAIL, CUS_PASSWORD) VALUES ('', ?, ?, ?, ?)", [firstName, lastName, email, password]
    );

    res.send("Account Created!")
});

app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const [users] = await db.execute(
        "SELECT CUS_ID FROM CUSTOMER WHERE CUS_EMAIL = ? AND CUS_PASSWORD = ?", [email, password]
    );
    
    if (users.length === 0) {
        return res.status(401).send("Wrong email or password");
    }

    res.json({ customerId: users[0].CUS_ID});
})

app.post("/order", async (req, res) => {
    const { customerId, address, items, paymentMethod } = req.body;
    const method = paymentMethod === "Online Payment" ? "Online Payment" : "Cash";

    await db.execute(
        "INSERT INTO ORDERS (ORDER_ID, CUS_ID, ORDER_STATUS, ORDER_TYPE, DELIVERY_FEE, DELIVERY_ADDRESS) VALUES ('', ?, 'PENDING', 'Delivery', 50, ?)", [customerId, address]
    );

    const [orders] = await db.execute(
        "SELECT ORDER_ID FROM ORDERS WHERE CUS_ID = ? ORDER BY ORDER_ID DESC LIMIT 1", [customerId]
    );

    const orderId = orders[0].ORDER_ID;

    for (const item of items) {
        const [menu] = await db.execute("SELECT ITEM_PRICE FROM MENU_ITEM WHERE ITEM_ID = ?", [item.id]);

        await db.execute(
            "INSERT INTO ORDER_DETAIL (ORDER_DETAIL_ID, ORDER_ID, ITEM_ID, ORDER_QUANTITY, ORDER_PRICE) VALUES ('', ?, ?, ?, ?)", [orderId, item.id, item.quantity, menu[0].ITEM_PRICE]
        );
    }

    await db.execute(
        "INSERT INTO PAYMENT (PAYMENT_ID, ORDER_ID, PAYMENT_METHOD, PAYMENT_AMOUNT) VALUES ('', ?, ?, 0)", [orderId, method]
    );

    res.send("Order placed: " + orderId);
});

app.listen(3000, () => {
    console.log("Server is running at http://localhost:3000/home.html")
});