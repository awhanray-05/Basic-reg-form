const USER = require("./models/user.js")
const express = require("express")
const router = express.Router();

router.post("/", async (req,res) => {
    const {name, email, password} = req.body

    const user = await USER.create({
        name,
        email,
        password
    })

    await user.save();

    return res.json({message: "Login successfully"})
})

module.exports = router;