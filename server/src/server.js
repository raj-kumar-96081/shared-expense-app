const express = require('express');

const app = express();

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Server running"
    });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`Expense server is running on port ${PORT}`);
})