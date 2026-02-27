const express = require("express");
const mongoose = require('mongoose');
const app = express();
const resturantRoute = require("./routes/restaurant.routes")


mongoose.connect('mongodb+srv://lohitkumar2003_db_user:@clusterfeb27.ll4kmof.mongodb.net/')
.then(()=>{
    console.log('DB CONNECTED')
})
.catch((err)=>{
    console.log("DB NOT CONNECTED")
})

app.use(express.json()); 

resturantRoute(app);

const PORT = 8000;
app.listen(PORT , ()=>{
    console.log(`SERVER CONNECTED AT PORT ${PORT} `)
})