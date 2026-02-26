const {fetchRestaurant , createRestaurant ,patchRestaurant , deleteRestaurant} = require("../controller/restaurant.controller")

function restaurantRoute(app){
    app.get("/api/restaurants", fetchRestaurant),
    app.post("/api/restaurants" , createRestaurant),
     app.patch("/api/restaurants/:id", patchRestaurant)
      app.delete("/api/restaurants/:id", deleteRestaurant)
}



module.exports = restaurantRoute;



