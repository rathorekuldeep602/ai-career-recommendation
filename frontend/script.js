// Global state
let currentUser = null;
const API_BASE = 'http://localhost:3000/api';

// DOM manipulation functions
function showSignup() {
    hideAll();
    document.getElementById('signup').style.display = 'block';
}

function showLogin() {
    hideAll();
    document.getElementById('login').style.display = 'block';
}

function showForm() {
    hideAll();
    document.getElementById('formPage').style.display = 'block';
    loadAssessmentForm();
}

function showLoading() {
    hideAll();
    document.getElementById('loading').style.display = 'flex';
}

function hideAll() {
    const containers = ['landing', 'signup', 'login', 'formPage', 'loading'];
    containers.forEach(id => {
        document.getElementById(id).style.display = 'none';
    });
    document.getElementById('landing').style.display = 'block';
}

function goBackToLanding() {
    window.location.href = 'index.html';
}

// Auth handlers
document.getElementById('signupForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = {
        name: document.getElementById('signupName').value,
        email: document.getElementById('signupEmail').value,
        password: document.getElementById('signupPassword').value
    };

    try {
        const response = await fetch(`${API_BASE}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        const result = await response.json();
        if (response.ok) {
            alert('Account created successfully!');
            showLogin();
        } else {
            alert(result.message || 'Signup failed');
        }
    } catch (error) {
        alert('Network error. Please try again.');
    }
});

document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = {
        email: document.getElementById('loginEmail').value,
        password: document.getElementById('loginPassword').value
    };

    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        const result = await response.json();
        if (response.ok) {
            localStorage.setItem('token', result.token);
            currentUser = result.user;
            showForm();
        } else {
            alert(result.message || 'Login failed');
        }
    } catch (error) {
        alert('Network error. Please try again.');
    }
});

// Assessment form
function loadAssessmentForm() {
    const questionsContainer = document.getElementById('questions');
    const questions = [
        {
            id: 'education',
            question: 'What is your highest level of education?',
            type: 'select',
            options: ['High School', 'Bachelor\'s', 'Master\'s', 'PhD', 'Bootcamp']
        },
        {
            id: 'experience',
            question: 'How many years of professional experience do you have?',
            type: 'select',
            options: ['0-1 year', '1-3 years', '3-5 years', '5+ years']
        },
        {
            id: 'programming',
            question: 'Which programming languages do you know? (Select all that apply)',
            type: 'checkbox',
            options: ['JavaScript', 'Python', 'Java', 'C++', 'Go', 'Rust']
        },
        {
            id: 'frameworks',
            question: 'Which frameworks/tools are you familiar with?',
            type: 'checkbox',
            options: ['React', 'Node.js', 'Django', 'Spring Boot', 'Flutter', 'Docker']
        },
        {
            id: 'interests',
            question: 'Which areas interest you most?',
            type: 'checkbox',
            options: ['Web Development', 'Mobile Apps', 'Data Science', 'DevOps', 'AI/ML', 'Cybersecurity']
        }
    ];

    questionsContainer.innerHTML = '';
    questions.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question';
        questionDiv.innerHTML = `
            <label>${q.question}</label>
            ${q.type === 'checkbox' ? 
                q.options.map(option => `
                    <label class="checkbox-label">
                        <input type="checkbox" name="${q.id}[]" value="${option}">
                        ${option}
                    </label>
                `).join('') :
                `<select name="${q.id}" class="form-select">
                    ${q.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                </select>`
            }
        `;
        questionsContainer.appendChild(questionDiv);
    });
}

document.getElementById('assessmentForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    showLoading();

    const formData = new FormData(e.target);
    const assessmentData = {
        education: formData.get('education'),
        experience: formData.get('experience'),
        programming: Array.from(formData.getAll('programming[]')),
        frameworks: Array.from(formData.getAll('frameworks[]')),
        interests: Array.from(formData.getAll('interests[]'))
    };

    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE}/recommendation/assess`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(assessmentData)
        });

        const result = await response.json();
        localStorage.setItem('recommendationResult', JSON.stringify(result));
        
        setTimeout(() => {
            window.location.href = 'result.html';
        }, 2000);
    } catch (error) {
        alert('Error generating recommendations');
        goBackToLanding();
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    if (token) {
        // Auto-login if token exists
        showForm();
    }
});