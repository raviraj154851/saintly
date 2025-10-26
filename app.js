const express = require("express");
const axios = require("axios");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

const SHOPIFY_API_URL = `https://${process.env.SHOPIFY_STORE_URL}/admin/api/2024-10/products.json`;

app.get("/api/products", async (req, res) => {
  try {
    const response = await axios.get(SHOPIFY_API_URL, {
      headers: {
        "X-Shopify-Access-Token": process.env.SHOPIFY_ACCESS_TOKEN,
        "Content-Type": "application/json",
      },
    });
    res.status(200).json(response.data.products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
