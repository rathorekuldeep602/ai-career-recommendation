// Skill matching algorithm
const matchSkills = (userSkills, requiredSkills, niceToHaveSkills = []) => {
    const requiredMatch = requiredSkills.filter(skill => 
        userSkills.some(userSkill => 
            userSkill.toLowerCase().includes(skill.toLowerCase()) || 
            skill.toLowerCase().includes(userSkill.toLowerCase())
        )
    ).length;

    const niceMatch = niceToHaveSkills.filter(skill => 
        userSkills.some(userSkill => 
            userSkill.toLowerCase().includes(skill.toLowerCase()) || 
            skill.toLowerCase().includes(userSkill.toLowerCase())
        )
    ).length;

    const requiredScore = (requiredMatch / requiredSkills.length) * 70;
    const niceScore = (niceMatch / niceToHaveSkills.length) * 30;
    
    return Math.min(100, Math.max(0, requiredScore + niceScore));
};

// Calculate skill gap
const calculateSkillGap = (userSkills, requiredSkills) => {
    return requiredSkills.filter(skill => 
        !userSkills.some(userSkill => 
            userSkill.toLowerCase().includes(skill.toLowerCase()) || 
            skill.toLowerCase().includes(userSkill.toLowerCase())
        )
    ).slice(0, 5); // Top 5 gaps
};

// Generate personalized roadmap
const generateRoadmap = (skillGap, careerName) => {
    const baseRoadmaps = {
        'Frontend Developer': [
            'Complete freeCodeCamp Responsive Web Design',
            'Build 3 React projects',
            'Learn CSS Grid & Flexbox',
            'Master JavaScript ES6+'
        ],
        'Backend Developer': [
            'Build REST API with Node.js/Express',
            'Learn MongoDB/PostgreSQL',
            'Implement JWT authentication',
            'Deploy to Heroku/Vercel'
        ],
        'Fullstack Developer': [
            'Build complete MERN stack app',
            'Learn state management (Redux/Zustand)',
            'Implement real-time features (Socket.io)',
            'Deploy fullstack app to cloud'
        ],
        'DevOps Engineer': [
            'Complete Docker & Kubernetes course',
            'Set up CI/CD pipeline with GitHub Actions',
            'Learn Terraform for IaC',
            'Configure monitoring with Prometheus'
        ],
        'Data Scientist': [
            'Complete Andrew Ng ML course',
            'Build 5 data science projects',
            'Master Pandas & Scikit-learn',
            'Learn SQL for data analysis'
        ],
        'AI/ML Engineer': [
            'Complete Deep Learning Specialization',
            'Build 3 ML projects with TensorFlow',
            'Learn MLOps & model deployment',
            'Master PyTorch fundamentals'
        ],
        'Mobile App Developer': [
            'Build 3 Flutter apps',
            'Learn state management (Provider/Riverpod)',
            'Implement Firebase integration',
            'Publish app to App Store/Play Store'
        ],
        'Cybersecurity Analyst': [
            'Complete CompTIA Security+ course',
            'Practice with TryHackMe/HackTheBox',
            'Learn Wireshark & Nmap',
            'Set up home security lab'
        ]
    };

    let roadmap = baseRoadmaps[careerName] || [
        'Complete relevant online course',
        'Build 3 portfolio projects',
        'Join relevant communities',
        'Apply to entry-level positions'
    ];

    // Add personalized skill gap items
    skillGap.slice(0, 3).forEach(skill => {
        roadmap.splice(1, 0, `Learn ${skill} through practical projects`);
    });

    return roadmap.slice(0, 6);
};

module.exports = {
    matchSkills,
    calculateSkillGap,
    generateRoadmap
};