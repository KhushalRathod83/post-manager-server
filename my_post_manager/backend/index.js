const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 1. MongoDB Connection (Aapka Connection String)
mongoose.connect("mongodb+srv://admin:khushal123@post.n5bpkyl.mongodb.net/myPostManager?retryWrites=true&w=majority")
    .then(() => console.log("✅ Cloud MongoDB Connected!"))
    .catch((err) => console.log("❌ Connection Error: ", err.message));

// 2. Post Schema & Model
const postSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const Post = mongoose.model('Post', postSchema);

// -------------------------------------------
// 🚀 ROUTES (API Endpoints)
// -------------------------------------------

// A. SABHI POSTS KO LOAD KARNA (GET)
app.get('/posts', async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        res.json(posts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// B. NAYI POST BANANA (POST)
app.post('/posts', async (req, res) => {
    try {
        const newPost = new Post({ title: req.body.title, content: req.body.content });
        const saved = await newPost.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// C. POST KO UPDATE KARNA (PUT)
app.put('/posts/:id', async (req, res) => {
    try {
        const updated = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ⭐ D. SARI POSTS DELETE KARNA (DELETE ALL) - NEW CODE ADDED!
app.delete('/posts', async (req, res) => {
    try {
        const result = await Post.deleteMany({}); // Ye poora database khali kar dega
        res.status(200).json({ message: `Deleted ${result.deletedCount} posts successfully.` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// E. EK AKELI POST DELETE KARNA (DELETE SINGLE)
app.delete('/posts/:id', async (req, res) => {
    try {
        await Post.findByIdAndDelete(req.params.id);
        res.json({ message: "Post deleted successfully" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// 🚀 SERVER START
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server Live on Port ${PORT}`));