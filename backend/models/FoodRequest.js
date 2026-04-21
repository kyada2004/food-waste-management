const mongoose = require('mongoose');

// Define a clean schema without the old required fields
const FoodRequestSchema = new mongoose.Schema({
    requestNumber: { 
        type: String, 
        required: true, 
        unique: true 
    },
    foodItem: { type: String, required: true },
    quantity: { type: String, required: true },
    description: { type: String },
    registeredEmail: { type: String },
    
    // Updated Fields
    city: { type: String, required: true },
    state: { type: String, required: true },
    name: { type: String, required: true }, // Organization/Person Name
    personalNumber: { type: String }, // Phone Number
    address: { type: String }, // Address
    pickUpDate: { type: Date },
    
    // Status Fields
    approvalStatus: { 
        type: String, 
        enum: ['Pending', 'Approved', 'Rejected'], 
        default: 'Pending' 
    },
    ngoStatus: { 
        type: String, 
        default: 'Pending' 
    },
    acceptedByNgo: { type: String },
    acceptedAt: { type: Date }
}, { 
    timestamps: true,
    // This allows the schema to ignore fields not defined here
    strict: true 
});

// Avoid "OverwriteModelError" by checking if the model exists
module.exports = mongoose.models.FoodRequest || mongoose.model('FoodRequest', FoodRequestSchema);
