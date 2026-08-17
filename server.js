const express = require("express");
const path = require("path");

const app = express();
const port = 2009;

app.use(express.static(path.join(__dirname, "frontend")));

app.listen(port, () => {
    console.log(`my app is running at http://localhost:${port}`);
});