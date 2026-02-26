const mongoose = require("mongoose");


//schema
const restaurantSchema = new mongoose.Schema({
    name : String ,
    AvgRating : String ,
    deliveryTime : String , 
    cuisines : String,
    imageUrl : String 
})




//models

const RestaurantModel = mongoose.model("Restaurant" , restaurantSchema )

module.exports = RestaurantModel;
