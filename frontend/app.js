// Enhanced AI Healthcare Diagnostic System Frontend
// Features: Multi-page navigation, authentication, diagnostic tool, patient reports, scan analysis

// Mock user data storage (in production, this would be handled by backend)
let currentUser = null;
let userReports = [];

// Page navigation functions
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Update navbar active state if on home page
    if (pageId === 'homePage') {
        showSection('diagnostic');
    }
}

// Scroll to diagnostic tool on landing page
function scrollToDiagnostic() {
    const diagnosticSection = document.querySelector('.landing-diagnostic');
    if (diagnosticSection) {
        // Show the diagnostic section with animation
        diagnosticSection.classList.remove('hidden');
        diagnosticSection.classList.add('show');

        // Scroll to the diagnostic section
        setTimeout(() => {
            diagnosticSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);

        // Focus on the symptoms textarea for better UX
        setTimeout(() => {
            const symptomsInput = document.getElementById('landingSymptoms');
            if (symptomsInput) {
                symptomsInput.focus();
            }
        }, 700);
    }
}

function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.diagnostic-section, .reports-section, .scan-section');
    sections.forEach(section => section.classList.remove('active'));

    // Update navbar active state
    const navLinks = document.querySelectorAll('.navbar-menu a');
    navLinks.forEach(link => link.classList.remove('active'));

    // Show selected section
    const targetSection = document.getElementById(sectionName + 'Section');
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Update navbar
    const navLink = document.getElementById(sectionName + 'Nav');
    if (navLink) {
        navLink.classList.add('active');
    }

    // Load section data
    if (sectionName === 'reports') {
        loadReports();
    }
}

// Authentication functions
function login() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }

    // Mock authentication (in production, this would call backend API)
    if (email && password.length >= 6) {
        currentUser = {
            name: email.split('@')[0],
            email: email
        };

        // Load user data from localStorage
        loadUserData();

        // Update UI
        document.getElementById('userName').textContent = `Welcome, ${currentUser.name}`;

        // Navigate to home
        showPage('homePage');
    } else {
        alert('Invalid credentials. Please try again.');
    }
}

function signup() {
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value.trim();

    if (!name || !email || !password) {
        alert('Please fill in all fields');
        return;
    }

    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }

    // Mock registration (in production, this would call backend API)
    currentUser = {
        name: name,
        email: email
    };

    // Save user data
    saveUserData();

    // Update UI
    document.getElementById('userName').textContent = `Welcome, ${currentUser.name}`;

    // Navigate to home
    showPage('homePage');
}

function logout() {
    // Save user data before logout
    saveUserData();

    // Clear current user
    currentUser = null;

    // Navigate to landing page
    showPage('landingPage');
}

// Data persistence functions
function saveUserData() {
    if (currentUser) {
        const userData = {
            user: currentUser,
            reports: userReports
        };
        localStorage.setItem('aiHealthcareUser', JSON.stringify(userData));
    }
}

function loadUserData() {
    const savedData = localStorage.getItem('aiHealthcareUser');
    if (savedData) {
        const userData = JSON.parse(savedData);
        currentUser = userData.user;
        userReports = userData.reports || [];
    }
}

// Diagnostic functions
async function diagnose() {
    const symptoms = document.getElementById('symptoms').value.trim();
    const age = document.getElementById('age').value;
    const gender = document.getElementById('gender').value;

    // Enhanced validation
    if (!symptoms) {
        showResult('<p style="color: red;"><i class="fas fa-exclamation-triangle"></i> Please describe your symptoms.</p>', 'error');
        return;
    }

    // Show loading state
    setLoading(true);
    const resultDiv = document.getElementById('result');
    resultDiv.style.display = 'none';

    try {
        const requestData = {
            symptoms: symptoms,
            age: age ? parseInt(age) : null,
            gender: gender || null
        };

        const response = await fetch('/diagnose', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestData),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        displayDiagnosis(data);

        // Save to reports
        saveDiagnosisToReports(data, symptoms, age, gender);

    } catch (error) {
        console.error('Error:', error);
        showResult('<p style="color: red;"><i class="fas fa-exclamation-circle"></i> Unable to get diagnosis. Please check your connection and try again.</p>', 'error');
    } finally {
        setLoading(false);
    }
}

function displayDiagnosis(data) {
    let html = `
        <h3><i class="fas fa-stethoscope"></i> AI Diagnosis Result</h3>
        <p><strong>Diagnosis:</strong> ${data.diagnosis}</p>
        <p><strong>Confidence:</strong> <span class="confidence">${Math.round(data.confidence * 100)}%</span></p>
    `;

    if (data.recommendations && data.recommendations.length > 0) {
        html += '<div class="recommendations"><strong>Recommendations:</strong><ul>';
        data.recommendations.forEach(rec => {
            html += `<li>${rec}</li>`;
        });
        html += '</ul></div>';
    }

    if (data.disclaimer) {
        html += `<p><em>${data.disclaimer}</em></p>`;
    }

    showResult(html, 'success');
}

function showResult(content, type) {
    const resultDiv = document.getElementById('result');
    resultDiv.className = `result ${type}`;
    resultDiv.innerHTML = content;
    resultDiv.style.display = 'block';
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

function setLoading(isLoading) {
    const diagnoseBtn = document.getElementById('diagnoseBtn');
    const btnText = document.querySelector('.btn-text');
    const loading = document.getElementById('loading');

    diagnoseBtn.disabled = isLoading;
    btnText.style.display = isLoading ? 'none' : 'flex';
    loading.style.display = isLoading ? 'flex' : 'none';
}

function saveDiagnosisToReports(data, symptoms, age, gender) {
    const report = {
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        symptoms: symptoms,
        diagnosis: data.diagnosis,
        confidence: data.confidence,
        recommendations: data.recommendations || [],
        age: age,
        gender: gender
    };

    userReports.unshift(report); // Add to beginning
    saveUserData();
}

// Landing page diagnostic function (no user account required)
async function landingDiagnose() {
    const symptoms = document.getElementById('landingSymptoms').value.trim();
    const age = document.getElementById('landingAge').value;
    const gender = document.getElementById('landingGender').value;

    // Enhanced validation
    if (!symptoms) {
        showLandingResult('<p style="color: red;"><i class="fas fa-exclamation-triangle"></i> Please describe your symptoms.</p>', 'error');
        return;
    }

    // Show loading state
    setLandingLoading(true);
    const resultDiv = document.getElementById('landingResult');
    resultDiv.style.display = 'none';

    try {
        const requestData = {
            symptoms: symptoms,
            age: age ? parseInt(age) : null,
            gender: gender || null
        };

        const response = await fetch('/diagnose', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestData),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        displayLandingDiagnosis(data);

    } catch (error) {
        console.error('Error:', error);
        showLandingResult('<p style="color: red;"><i class="fas fa-exclamation-circle"></i> Unable to get diagnosis. Please check your connection and try again.</p>', 'error');
    } finally {
        setLandingLoading(false);
    }
}

function displayLandingDiagnosis(data) {
    let html = `
        <h3><i class="fas fa-stethoscope"></i> AI Diagnosis Result</h3>
        <p><strong>Diagnosis:</strong> ${data.diagnosis}</p>
        <p><strong>Confidence:</strong> <span class="confidence">${Math.round(data.confidence * 100)}%</span></p>
    `;

    if (data.recommendations && data.recommendations.length > 0) {
        html += '<div class="recommendations"><strong>Recommendations:</strong><ul>';
        data.recommendations.forEach(rec => {
            html += `<li>${rec}</li>`;
        });
        html += '</ul></div>';
    }

    if (data.disclaimer) {
        html += `<p><em>${data.disclaimer}</em></p>`;
    }

    // Add call-to-action for full features
    html += `
        <div style="margin-top: 20px; padding: 15px; background: #e8f5e8; border-radius: 8px; border: 1px solid #4caf50;">
            <p style="margin: 0; color: #2e7d32;"><strong>💡 Want to save your diagnosis and access more features?</strong></p>
            <p style="margin: 5px 0 10px 0; color: #2e7d32;">Create a free account to track your health history and get personalized insights!</p>
            <button onclick="showPage('signupPage')" style="background: #4CAF50; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer;">
                <i class="fas fa-user-plus"></i> Sign Up Now
            </button>
        </div>
    `;

    showLandingResult(html, 'success');
}

function showLandingResult(content, type) {
    const resultDiv = document.getElementById('landingResult');
    resultDiv.className = `result ${type}`;
    resultDiv.innerHTML = content;
    resultDiv.style.display = 'block';
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

function setLandingLoading(isLoading) {
    const diagnoseBtn = document.getElementById('landingDiagnoseBtn');
    const btnText = document.querySelector('#landingDiagnoseBtn .btn-text');
    const loading = document.getElementById('landingLoading');

    diagnoseBtn.disabled = isLoading;
    if (btnText) btnText.style.display = isLoading ? 'none' : 'flex';
    if (loading) loading.style.display = isLoading ? 'flex' : 'none';
}

// Reports functions
function loadReports() {
    const reportsGrid = document.getElementById('reportsGrid');
    reportsGrid.innerHTML = '';

    if (userReports.length === 0) {
        reportsGrid.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <i class="fas fa-file-medical" style="font-size: 3em; margin-bottom: 20px;"></i>
                <h3>No reports yet</h3>
                <p>Use the diagnostic tool to get your first health report</p>
            </div>
        `;
        return;
    }

    userReports.forEach(report => {
        const reportCard = document.createElement('div');
        reportCard.className = 'report-card';
        reportCard.innerHTML = `
            <div class="report-date">${report.date}</div>
            <div class="report-symptoms"><strong>Symptoms:</strong> ${report.symptoms}</div>
            <div class="report-diagnosis"><strong>Diagnosis:</strong> ${report.diagnosis}</div>
            <div style="margin-top: 10px; color: #4CAF50; font-weight: 500;">
                Confidence: ${Math.round(report.confidence * 100)}%
            </div>
        `;
        reportsGrid.appendChild(reportCard);
    });
}

// Scan functions
document.addEventListener('DOMContentLoaded', function() {
    // Initialize drag and drop for scan upload
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');

    if (uploadArea && fileInput) {
        // Drag and drop events
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            const files = e.dataTransfer.files;
            handleFileUpload(files);
        });

        // File input change
        fileInput.addEventListener('change', (e) => {
            const files = e.target.files;
            handleFileUpload(files);
        });
    }

    // Check for existing user session
    loadUserData();
    if (currentUser) {
        document.getElementById('userName').textContent = `Welcome, ${currentUser.name}`;
        showPage('homePage');
    }
});

function handleFileUpload(files) {
    if (files.length === 0) return;

    const scanResult = document.getElementById('scanResult');
    const scanOutput = document.getElementById('scanOutput');

    // Mock scan analysis (in production, this would upload to backend)
    scanOutput.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <i class="fas fa-spinner fa-spin" style="font-size: 2em; color: #4CAF50; margin-bottom: 20px;"></i>
            <h4>Analyzing ${files.length} image(s)...</h4>
            <p>Please wait while our AI analyzes your medical images.</p>
        </div>
    `;
    scanResult.style.display = 'block';

    // Simulate processing time
    setTimeout(() => {
        scanOutput.innerHTML = `
            <div style="background: #f8f9f8; padding: 20px; border-radius: 10px;">
                <h4 style="color: #4CAF50;"><i class="fas fa-check-circle"></i> Analysis Complete</h4>
                <p><strong>Files Processed:</strong> ${files.length} image(s)</p>
                <p><strong>AI Analysis:</strong> No abnormalities detected in the uploaded images. However, this is a preliminary analysis.</p>
                <div style="background: #fff3cd; padding: 15px; border-radius: 5px; margin-top: 15px;">
                    <strong>Important:</strong> This AI analysis is for educational purposes only. Please consult with a qualified medical professional for accurate diagnosis and interpretation of medical images.
                </div>
            </div>
        `;
    }, 3000);
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    // ESC key to go back to landing (if not on landing)
    if (e.key === 'Escape') {
        const activePage = document.querySelector('.page.active');
        if (activePage && activePage.id !== 'landingPage') {
            showPage('landingPage');
        }
    }
});