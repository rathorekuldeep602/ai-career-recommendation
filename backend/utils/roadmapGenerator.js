// AI-powered roadmap generation
const generateCompleteRoadmap = (userProfile, topCareer) => {
    const { education, experience, skills } = userProfile;
    const skillGap = analyzeSkillGaps(skills, topCareer.requiredSkills);
    
    return {
        month1: generateMonth1Roadmap(skillGap, experience),
        month2: generateMonth2Roadmap(skillGap),
        month3: generateMonth3Roadmap(topCareer),
        resources: getCuratedResources(topCareer.category),
        milestones: generateMilestones(topCareer)
    };
};

const generateMonth1Roadmap = (skillGap, experience) => {
    if (experience === '0-1 year') {
        return [
            'Complete fundamentals course',
            `Master ${skillGap[0]?.skill || 'core concepts'}`,
            'Build first mini-project',
            'Join relevant Discord/Reddit communities'
        ];
    }
    return [
        `Deep dive into ${skillGap[0]?.skill}`,
        'Review advanced concepts',
        'Refactor existing projects',
        'Start portfolio website'
    ];
};

const generateMonth2Roadmap = (skillGap) => {
    return [
        `Complete ${skillGap[1]?.skill || 'intermediate project'}`,
        'Build complex application',
        'Implement best practices',
        'Code review with peers'
    ];
};

const generateMonth3Roadmap = (career) => {
    return [
        'Build portfolio showcase project',
        'Deploy production application',
        `Prepare for ${career.name} interviews`,
        'Apply to 10+ positions weekly'
    ];
};

const getCuratedResources = (category) => {
    const resourcesByCategory = {
        'Frontend': ['React.dev', 'TailwindCSS', 'Framer Motion'],
        'Backend': ['Node.js docs', 'Prisma', 'TypeORM'],
        'DevOps': ['Docker Hub', 'Kubernetes.io', 'Terraform docs'],
        'Data Science': ['Kaggle', 'Fast.ai', 'Papers with Code']
    };
    return resourcesByCategory[category] || [];
};

const generateMilestones = (career) => {
    return [
        `Complete ${career.name} certification`,
        'Land first ${career.category.toLowerCase()} role',
        'Contribute to open source',
        'Mentor junior developers'
    ];
};

// Simple gap analysis for roadmap
const analyzeSkillGaps = (userSkills, requiredSkills) => {
    return requiredSkills
        .filter(skill => !userSkills.some(s => s.toLowerCase().includes(skill.toLowerCase())))
        .slice(0, 3)
        .map(skill => ({ skill, priority: 'high' }));
};

module.exports = {
    generateCompleteRoadmap,
    generateMonth1Roadmap,
    generateMonth2Roadmap,
    generateMonth3Roadmap
};