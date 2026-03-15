const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

const auth = (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ error: 'No token' });
    
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};

router.post('/assess', auth, async (req, res) => {
  console.log('📥 Assessment received:', req.body);
  
  try {
    // MOCK PERFECT DATA (Real AI later)
    const recommendations = [
      {
        name: "Frontend Developer",
        description: "Build modern web applications",
        matchScore: 92,
        salaryRange: "$70K - $120K",
        skillGap: ["TypeScript", "Next.js"],
        roadmap: ["React course", "Build portfolio", "Deploy"]
      },
      {
        name: "Fullstack Developer",
        description: "Complete web apps frontend+backend",
        matchScore: 87,
        salaryRange: "$90K - $160K", 
        skillGap: ["Node.js", "MongoDB"],
        roadmap: ["MERN stack", "Auth system", "Deploy"]
      },
      {
        name: "Backend Developer",
        description: "Powerful APIs and servers",
        matchScore: 78,
        salaryRange: "$80K - $140K",
        skillGap: ["Docker", "AWS"],
        roadmap: ["Node.js API", "Database", "Deploy"]
      }
    ];

    const responseData = {
      recommendations,           // ← CRITICAL: Array required
      skillMatchScore: 85,
      growthPotential: 9
    };

    console.log('📤 Sending:', responseData.recommendations.length, 'careers');
    
    res.json(responseData);  // ← EXACT frontend format
  } catch (error) {
    console.error('💥 ERROR:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;