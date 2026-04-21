const mongoose = require('mongoose');

const AdminSchema = new mongoose.Schema({
    username: { type: String, unique: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    password: { type: String, required: true } // Should be hashed in practice
}, { timestamps: true });

module.exports = mongoose.model('Admin', AdminSchema);
