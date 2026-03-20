const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

// =======================
// MONGODB CONNECTION
// =======================
mongoose.connect(
    "mongodb+srv://gokuladmin:Gokul%40123@cluster0.zibaytm.mongodb.net/gokulDB?retryWrites=true&w=majority",
    {
        serverSelectionTimeoutMS: 5000
    }
)
    .then(() => {
        console.log("✅ MongoDB Atlas Connected")
    })
    .catch(err => {
        console.log("❌ MongoDB Error:", err)
    })

// =======================
// ORDER SCHEMA + MODEL
// =======================
const orderSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    products: Array, // 🔥 changed to Array (important)
    total: Number,

    status: {
        type: String,
        default: "Pending"
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
})

// 🔥 THIS LINE FIXES YOUR ERROR
const Order = mongoose.model("Order", orderSchema)


// =======================
// API: SAVE ORDER
// =======================
app.post("/api/orders", async (req, res) => {

    console.log("📦 Incoming Order:", req.body)

    try {

        const order = new Order(req.body)

        await order.save()

        console.log("✅ Order saved successfully")

        res.json({ message: "Order saved successfully" })

    } catch (err) {

        console.log("❌ Error saving order:", err)

        res.status(500).json({ message: "Error saving order" })
    }

})


// =======================
// GET ALL ORDERS
// =======================
app.get("/api/orders", async (req, res) => {

    try {
        const orders = await Order.find().sort({ createdAt: -1 })
        res.json(orders)
    } catch (err) {
        res.status(500).json({ message: "Error fetching orders" })
    }

})


// =======================
// UPDATE ORDER STATUS
// =======================
app.put("/api/orders/:id", async (req, res) => {

    try {
        await Order.findByIdAndUpdate(req.params.id, {
            status: req.body.status
        })

        res.json({ message: "Status updated" })
    } catch (err) {
        res.status(500).json({ message: "Update failed" })
    }

})


// =======================
// TEST ROUTE
// =======================
app.get("/", (req, res) => {
    res.send("Backend Running ✅")
})


// =======================
// SERVER START
// =======================
app.listen(5000, () => {
    console.log("🚀 Server running on port 5000")
})