import mongoose from "mongoose";

const EmployeeSchema= new mongoose.Schema({

name: {type:String, required:[true,'Name Required']},
extension:{type:Number, required:[true,'extension Required']},
email:{type:String, required:[true,'email Required']},
title:{type:String, required:[true,'title Required']},
currentlyEmployed: {type:Boolean, default:true},
dateHired:{type:Date,default:Date.now},


});

export default mongoose.model('Employees',EmployeeSchema);
