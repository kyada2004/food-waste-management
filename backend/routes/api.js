const express = require('express');
const router = express.Router();

const FoodRequest = require('../models/FoodRequest');
const Donor = require('../models/Donor');
const NGO = require('../models/NGO');
const ContactMessage = require('../models/ContactMessage');
const Notification = require('../models/Notification');
const Admin = require('../models/Admin');

// --- FoodRequest Routes ---
router.post('/foodRequests', async (req, res) => {
    try {
        const requestData = { ...req.body };
        
        // Ensure requestNumber exists
        if (!requestData.requestNumber) {
            requestData.requestNumber = "REQ" + Date.now() + Math.floor(Math.random() * 1000);
        }

        // Create the new request using the data from the body
        const newRequest = new FoodRequest(requestData);
        
        // Save the request to MongoDB
        const savedRequest = await newRequest.save();
        res.status(201).json(savedRequest);
    } catch (err) {
        console.error("Save Error:", err.message);
        res.status(400).json({ error: err.message });
    }
});

router.get('/foodRequests', async (req, res) => {
    try {
        const requests = await FoodRequest.find();
        res.json(requests);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/foodRequests/:id', async (req, res) => {
    try {
        const request = await FoodRequest.findById(req.params.id);
        if (!request) return res.status(404).json({ message: 'Not Found' });
        res.json(request);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/foodRequests/:id', async (req, res) => {
    try {
        const updatedRequest = await FoodRequest.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedRequest);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.delete('/foodRequests/:id', async (req, res) => {
    try {
        await FoodRequest.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- Donor Routes ---
router.post('/donors', async (req, res) => {
    try {
        const donor = new Donor(req.body);
        const savedDonor = await donor.save();
        res.status(201).json(savedDonor);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get('/donors', async (req, res) => {
    try {
        const donors = await Donor.find();
        res.json(donors);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- NGO Routes ---
router.post('/ngos', async (req, res) => {
    try {
        const ngo = new NGO(req.body);
        const savedNgo = await ngo.save();
        res.status(201).json(savedNgo);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get('/ngos', async (req, res) => {
    try {
        const ngos = await NGO.find();
        res.json(ngos);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- ContactMessage Routes ---
router.post('/contactMessages', async (req, res) => {
    try {
        const msg = new ContactMessage(req.body);
        const savedMsg = await msg.save();
        res.status(201).json(savedMsg);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get('/contactMessages', async (req, res) => {
    try {
        const msgs = await ContactMessage.find();
        res.json(msgs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- Notification Routes ---
router.post('/notifications', async (req, res) => {
    try {
        const notification = new Notification(req.body);
        const savedNotification = await notification.save();
        res.status(201).json(savedNotification);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get('/notifications', async (req, res) => {
    try {
        const notifications = await Notification.find();
        res.json(notifications);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- Admin Routes ---
router.post('/admins', async (req, res) => {
    try {
        const admin = new Admin(req.body);
        const savedAdmin = await admin.save();
        res.status(201).json(savedAdmin);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get('/admins', async (req, res) => {
    try {
        const admins = await Admin.find();
        res.json(admins);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add singular routes for api/admin as requested
router.get('/admin', async (req, res) => {
    try {
        const admins = await Admin.find();
        res.json(admins);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/admin/login', async (req, res) => {
    const { usernameOrEmailOrPhone, password } = req.body;
    try {
        const admin = await Admin.findOne({
            $or: [
                { username: usernameOrEmailOrPhone },
                { email: usernameOrEmailOrPhone },
                { phone: usernameOrEmailOrPhone }
            ],
            password: password // In production, use bcrypt.compare
        });

        if (admin) {
            res.json({ message: 'Login successful', admin });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
