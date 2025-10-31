const mongoose = require('mongoose');

const connection = async ()=>{


    try {
        await mongoose.connect("mongodb://localhost:27017/mydb")
        console.log("DB connected");
        console.log(mongoose.connection.readyState);
    } catch (error) {
        console.log("DB not connected", error);
    }

}

connection();
module.exports = {connection}