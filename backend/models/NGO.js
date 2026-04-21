const mongoose = require('mongoose');

const NGOSchema = new mongoose.Schema({
    name: { type: String, required: true },
    organizationName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    description: { type: String },
    password: { type: String, required: true }, // Should be hashed in practice
    registeredAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('NGO', NGOSchema);
