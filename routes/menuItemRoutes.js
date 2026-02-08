const express = require("express");
const router = express.Router();
const MenuItem = require("./../models/MenuItem");



//menu method to get the person
router.post('/', async (req, res) => {
    try {
        const data = req.body

        const newMenu = new MenuItem(data);
        const response = await newMenu.save();
        console.log('data saved');
        res.status(200).json(response);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })

    }

})


router.get('/', async (req, res) => {
    try {
        const data = await MenuItem.find();
        console.log('data fetched');
        res.status(200).json(data);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal Server Error' });

    }

})

//comment added for testing purpose
module.exports = router;