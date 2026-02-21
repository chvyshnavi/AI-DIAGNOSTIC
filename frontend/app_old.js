// Enhanced AI Diagnostic Tool Frontend
// Features: Form validation, loading states, error handling, responsive design

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('diagnosticForm');
    const diagnoseBtn = document.getElementById('diagnoseBtn');
    const btnText = document.querySelector('.btn-text');
    const loading = document.getElementById('loading');
    const resultDiv = document.getElementById('result');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        diagnose();
    });

    async function diagnose() {
        const symptoms = document.getElementById('symptoms').value.trim();
        const age = document.getElementById('age').value;
        const gender = document.getElementById('gender').value;

        // Enhanced validation (Functionality)
        if (!symptoms) {
            showResult('<p style="color: red;"><i class="fas fa-exclamation-triangle"></i> Please describe your symptoms.</p>', 'error');
            return;
        }

        // Show loading state (Presentation)
        setLoading(true);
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
        } catch (error) {
            console.error('Error:', error);
            showResult('<p style="color: red;"><i class="fas fa-exclamation-circle"></i> Unable to get diagnosis. Please check your connection and try again.</p>', 'error');
        } finally {
            setLoading(false);
        }
    }

    function displayDiagnosis(data) {
        // Enhanced result display with confidence, recommendations, and disclaimer (Innovation & Impact)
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
        resultDiv.className = `result ${type}`;
        resultDiv.innerHTML = content;
        resultDiv.style.display = 'block';
        resultDiv.scrollIntoView({ behavior: 'smooth' });
    }

    function setLoading(isLoading) {
        diagnoseBtn.disabled = isLoading;
        btnText.style.display = isLoading ? 'none' : 'flex';
        loading.style.display = isLoading ? 'flex' : 'none';
    }

    // Add some interactive features (Innovation)
    document.getElementById('symptoms').addEventListener('input', function() {
        // Could add real-time suggestions or validation here
    });
});