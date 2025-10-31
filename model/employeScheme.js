const mongoose = require('mongoose');

const empSchema = new mongoose.Schema({
    employeeId:Number,
    fullName:String,
    email:{
        type:String,
        require:true,
        unique:true
    },
    phone:Number,
    department:String,
    position:String,
    dateOfJoining:{
        type:String,
        require:true
    }
});

module.exports = mongoose.model('employe', empSchema);