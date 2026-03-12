const express = require("express");
const path = require("node:path");
const app = express();
const port = 3000;
const userRoute = require("./backend/submitForm")
const { default: mongoose } = require("mongoose");

app.use(express.json());

const publicDir = path.join(__dirname, "frontend");
app.use(express.static(publicDir));

app.get("/", (req, res) => {
    res.sendFile(path.join(publicDir, "index.html"))
})

app.use("/submit", userRoute)

app.listen(port, () => {
    mongoose.connect("mongodb://localhost:27017/testdb")
    .then(
        console.log("MongoDB connected")
    )
    .catch((error) => {
        console.log(error);
    })
    console.log(`Server run on port ${port}`)
})