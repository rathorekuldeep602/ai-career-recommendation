// Advanced skill gap analysis
const analyzeSkillGap = (userSkills, careerRequirements) => {
    const gaps = [];
    const proficiencyScores = {};

    careerRequirements.forEach(skill => {
        const userHasSkill = userSkills.some(userSkill => 
            userSkill.toLowerCase().includes(skill.toLowerCase()) ||
            skill.toLowerCase().includes(userSkill.toLowerCase())
        );

        if (!userHasSkill) {
            gaps.push({
                skill,
                priority: 'high',
                learningTime: estimateLearningTime(skill),
                resources: getLearningResources(skill)
            });
        }
    });

    return {
        gaps,
        totalGaps: gaps.length,
        prioritySkills: gaps.slice(0, 3),
        proficiencyScore: calculateProficiency(userSkills, careerRequirements)
    };
};

const estimateLearningTime = (skill) => {
    const timeEstimates = {
        'JavaScript': '2-4 weeks',
        'React': '4-6 weeks',
        'Node.js': '4-6 weeks',
        'Python': '2-4 weeks',
        'Docker': '1-2 weeks',
        'AWS': '4-8 weeks',
        'Kubernetes': '6-8 weeks',
        'Machine Learning': '8-12 weeks'
    };
    return timeEstimates[skill] || '4-6 weeks';
};

const getLearningResources = (skill) => {
    const resources = {
        'JavaScript': ['freeCodeCamp', 'JavaScript.info', 'MDN Web Docs'],
        'React': ['React.dev', 'Scrimba React Course', 'Epic React'],
        'Node.js': ['Node.js docs', 'The Net Ninja', 'freeCodeCamp'],
        'Python': ['Python.org', 'Automate the Boring Stuff', 'Codecademy'],
        'Docker': ['Docker docs', 'Katacoda', 'Play with Docker'],
        'AWS': ['AWS Free Tier', 'A Cloud Guru', 'Adrian Cantrill courses']
    };
    return resources[skill] || ['Official documentation', 'YouTube tutorials', 'Udemy courses'];
};

const calculateProficiency = (userSkills, requirements) => {
    const matches = requirements.filter(req => 
        userSkills.some(skill => skill.toLowerCase().includes(req.toLowerCase()))
    );
    return Math.round((matches.length / requirements.length) * 100);
};

module.exports = {
    analyzeSkillGap,
    estimateLearningTime,
    getLearningResources
};