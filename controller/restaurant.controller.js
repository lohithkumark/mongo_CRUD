const RestaurantModel = require("../models/restaurant.model");

async function createRestaurant(req , res){
        let { name, AvgRating, deliveryTime, cuisines, imageUrl } = req.body;
        const newRestaurant = await RestaurantModel.create({ name, AvgRating, deliveryTime, cuisines, imageUrl } );
        res.status(201).json({newRestaurant})
}

async function fetchRestaurant(req , res){
    const allrestaurants = await RestaurantModel.find();
    res.status(200).json({restaurant :allrestaurants})
}


async function patchRestaurant(req , res){
        let {id} = req.params;
       await RestaurantModel.findByIdAndUpdate(id , req.body);
       res.status(200).send("Restaurant updated successfully")
}

async function deleteRestaurant(req , res){
        let {id} = req.params;
       await RestaurantModel.findByIdAndDelete(id);
       console.log("Deleted successfully")
}




module.exports = {fetchRestaurant , createRestaurant , patchRestaurant , deleteRestaurant };