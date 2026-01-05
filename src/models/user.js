import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {type: String},
    role: {type: String, enum: ['Customer', 'Admin', 'DeliveryPartner'], default: 'user', required: true}, 
    isActivated: {type: Boolean, default: false},
}, {timestamps: true});
    
const customerSchema = new mongoose.Schema(
    {...userSchema.obj,
        phone: {type: number, unique:true, required: true},
        role: {type: String, enum:['Customer'], default: 'Customer'},
        liveLocation: {
            latitude: {type: Number, required: true},
            longitude: {type: Number, required: true},
        },
        address:{type: String, required: true},
    });

