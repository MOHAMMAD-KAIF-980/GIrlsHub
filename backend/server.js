const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middlewares
app.use(express.json()); 
app.use(cors());         

// 1. DATABASE CONNECTION
mongoose.connect('mongodb://127.0.0.1:27017/girlsHubDB')
.then(() => console.log("✅ Success: MongoDB Connected!"))
.catch(err => console.error("❌ Error: DB Connection Fail:", err));

// 2. DATA MODEL (Schema)
const taskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    date: { type: Date, default: Date.now }
});
const Task = mongoose.model('Task', taskSchema);

// 3. ROUTES (Raaste)

// A. Sabhi tasks ko dekhne ke liye (GET)
app.get('/tasks', async (req, res) => {
    try {
        const tasks = await Task.find().sort({ date: -1 });
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: "Load error" });
    }
});

// B. Naya task add karne ke liye (POST)
app.post('/tasks', async (req, res) => {
    try {
        const newTask = new Task({ title: req.body.title });
        await newTask.save();
        res.status(201).json(newTask);
    } catch (error) {
        res.status(400).json({ message: "Save error" });
    }
});

// C. Task delete karne ke liye (DELETE)
app.delete('/tasks/:id', async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Deleted" });
    } catch (error) {
        res.status(500).json({ message: "Delete error" });
    }
});

// 4. SERVER START
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server: http://localhost:${PORT}`));