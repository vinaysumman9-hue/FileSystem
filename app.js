const express = require('express');
const fs = require('fs').promises;
const app = express();
const PORT = 3000;

app.get("/", async (req, res) => {
    try {
        const data = await fs.readFile("example.txt", "utf-8");
        res.send(data);
    } catch (error) {
        console.error('Error reading file', error);
        res.status(500).send("Internal Server Error");
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});