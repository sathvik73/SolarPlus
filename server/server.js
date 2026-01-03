
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/solar-app';
let isConnected = false;

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected');
        isConnected = true;
    })
    .catch(err => {
        console.log('MongoDB Connection Failed (Running in Demo Mode):', err.message);
        console.log('Application will run without identifying database.');
    });

// Serve Static Files
app.use(express.static(path.join(__dirname, '../dist')));

// Schema
const ApplicationSchema = new mongoose.Schema({
    fullName: String,
    phone: String,
    email: String,
    address: String,
    city: String,
    state: String,
    pincode: String,
    consumerNumber: String,
    monthlyUnits: String,
    ownershipStatus: String,
    hasPriorSubsidy: String,
    discomName: String,
    vendorName: String,
    panelBrand: String,
    inverterBrand: String,
    // New Fields
    siteVisitDate: Date,
    siteVisitTime: String,
    // Metadata
    submittedAt: { type: Date, default: Date.now },
    status: { type: String, default: 'Pending' }
});

const Application = mongoose.model('Application', ApplicationSchema);

// Routes
app.post('/api/submit-application', async (req, res) => {
    if (!isConnected) {
        console.log(' [Demo Mode] Application Received:', req.body);
        return res.status(200).json({ message: 'Application submitted successfully (Demo Mode)!', applicationId: 'demo-id' });
    }

    try {
        const newApplication = new Application(req.body);
        await newApplication.save();
        res.status(201).json({ message: 'Application submitted successfully!', applicationId: newApplication._id });
    } catch (error) {
        console.error('Error submitting application:', error);
        res.status(500).json({ message: 'Failed to submit application', error: error.message });
    }
});

// Catch-all route to serve the frontend
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} `);
});

