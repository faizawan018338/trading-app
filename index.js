// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());

// Database Connection (Industry Standard: Connection Pooling)
const mongoURI = "mongodb+srv://user:pass@cluster.mongodb.net/tradingDB"; 
mongoose.connect(mongoURI).then(() => console.log("DB Connected"));

// Professional Model
const TradeSchema = new mongoose.Schema({ pair: String, price: String, trend: String });
const Trade = mongoose.model('Trade', TradeSchema);

// API Endpoints
app.get('/api/data', async (req, res) => {
    const trades = await Trade.find();
    res.json({
        server: process.env.SERVER_ID || "BACKEND-01", // Nginx check karne ke liye
        timestamp: new Date().toISOString(),
        data: trades
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));