const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const Career = require('./models/Career');  // ← ADD THIS LINE (1)

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:5500', 'http://localhost:8080'],
    credentials: true
}));
app.use(express.json());
app.use(express.static('../frontend'));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/user', require('./routes/user'));
app.use(express.static(path.join(__dirname, '../frontend')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/user', require('./routes/user'));
app.use('/api/recommendation', require('./routes/recommendations'));
// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-career-rec');

const db = mongoose.connection;

db.once('open', async () => {  // ← STEP 1: Make this ASYNC
    console.log('✅ Connected to MongoDB');
    
    // ← STEP 2: ADD THIS ENTIRE BLOCK (SEEDING LOGIC)
   const count = await Career.countDocuments();

    if (count === 0) {
        const data = require('./data/careerData.json');
        await Career.insertMany(data);
        console.log("✅ Seeded");
    }
});
document.getElementById("assessmentForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        skills: ["coding", "logic"],
        interests: ["ai"],
        education: "btech"
    };

    document.getElementById("formPage").style.display = "none";
    document.getElementById("loading").style.display = "block";

    try {
        const res = await fetch("http://localhost:3000/api/recommendation", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await res.json();

        console.log("API RESULT =", result);

        localStorage.setItem(
            "recommendationResult",
            JSON.stringify(result)
        );

        window.location.href = "result.html";

    } catch (err) {
        console.error(err);
        alert("Server error");
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running: http://localhost:${PORT}`);
    console.log(`📱 Frontend: http://localhost:${PORT}/`);
});