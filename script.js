// Resume templates data
const templates = [
    { id: 1, name: "Modern Classic", type: "free", description: "Clean and professional design" },
    { id: 2, name: "Creative Designer", type: "free", description: "Perfect for creative professionals" },
    { id: 3, name: "Executive Pro", type: "paid", description: "Premium template for executives" },
    { id: 4, name: "Tech Specialist", type: "free", description: "Ideal for tech professionals" },
    { id: 5, name: "Corporate Elite", type: "paid", description: "Sophisticated corporate design" },
    { id: 6, name: "Startup Founder", type: "paid", description: "Dynamic template for entrepreneurs" }
];

// Load templates on homepage
function loadTemplates() {
    const grid = document.getElementById('templateGrid');
    if (!grid) return;

    grid.innerHTML = '';
    
    templates.forEach(template => {
        const card = document.createElement('div');
        card.className = 'template-card';
        card.innerHTML = `
            <div class="template-preview">
                <i class="fas fa-file-alt" style="font-size: 3rem; color: #667eea;"></i>
                <div style="margin-top: 1rem;">${template.name}</div>
            </div>
            <div class="template-info">
                <h3>${template.name}</h3>
                <p>${template.description}</p>
                <div class="template-price">
                    <span class="price ${template.type}">${template.type === 'free' ? 'Free' : '₹49'}</span>
                    <button class="btn ${template.type === 'free' ? 'btn-success' : 'btn-danger'}" 
                            onclick="selectTemplate(${template.id}, '${template.type}')">
                        ${template.type === 'free' ? 'Use Free' : 'Buy Now'}
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Select template
function selectTemplate(templateId, type) {
    sessionStorage.setItem('selectedTemplate', templateId);
    
    if (type === 'free') {
        window.location.href = 'editor.html';
    } else {
        window.location.href = `payment.html?template=${templateId}`;
    }
}

// Payment functionality
function initiatePayment() {
    const urlParams = new URLSearchParams(window.location.search);
    const templateId = urlParams.get('template');
    
    const options = {
        key: 'rzp_test_1234567890', // Demo Razorpay key
        amount: 4900, // ₹49 in paise
        currency: 'INR',
        name: 'AI Resume Builder',
        description: 'Premium Resume Template',
        image: 'https://via.placeholder.com/200x200?text=AI+Resume',
        handler: function (response) {
            // Payment successful
            alert('Payment successful! Redirecting to editor...');
            sessionStorage.setItem('selectedTemplate', templateId);
            sessionStorage.setItem('isPaid', 'true');
            window.location.href = 'editor.html';
        },
        prefill: {
            name: 'Test User',
            email: 'test@example.com',
            contact: '9999999999'
        },
        theme: {
            color: '#667eea'
        },
        modal: {
            ondismiss: function() {
                console.log('Payment cancelled');
            }
        }
    };
    
    const rzp = new Razorpay(options);
    rzp.open();
}

// Resume generation
function generatePreview() {
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        summary: document.getElementById('summary').value,
        skills: document.getElementById('skills').value,
        experience: document.getElementById('experience').value,
        education: document.getElementById('education').value,
        projects: document.getElementById('projects').value
    };
    
    // Validate required fields
    if (!formData.fullName || !formData.email) {
        alert('Please fill in all required fields (Name and Email)');
        return;
    }
    
    // Save data to localStorage
    localStorage.setItem('resumeData', JSON.stringify(formData));
    
    // Generate preview
    const templateId = sessionStorage.getItem('selectedTemplate') || 1;
    const resumeHTML = generateResumeHTML(formData, templateId);
    
    document.getElementById('resumePreview').innerHTML = resumeHTML;
    document.getElementById('downloadButtons').style.display = 'block';
}

// Generate resume HTML based on template
function generateResumeHTML(data, templateId) {
    const skillsArray = data.skills.split(',').map(s => s.trim()).filter(s => s);
    const template = templates.find(t => t.id == templateId);
    
    // Basic template (can be expanded with different designs)
    return `
        <div class="resume-template-${templateId}" style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <header style="text-align: center; margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 2px solid #667eea;">
                <h1 style="margin: 0; font-size: 2.5rem; color: #667eea;">${data.fullName}</h1>
                <div style="margin-top: 0.5rem; font-size: 1.1rem;">
                    <span>${data.email}</span>
                    ${data.phone ? ` | <span>${data.phone}</span>` : ''}
                    ${data.address ? ` | <span>${data.address}</span>` : ''}
                </div>
            </header>
            
            ${data.summary ? `
                <section style="margin-bottom: 2rem;">
                    <h2 style="color: #667eea; border-bottom: 1px solid #ddd; padding-bottom: 0.5rem;">Professional Summary</h2>
                    <p style="margin-top: 1rem;">${data.summary}</p>
                </section>
            ` : ''}
            
            ${skillsArray.length > 0 ? `
                <section style="margin-bottom: 2rem;">
                    <h2 style="color: #667eea; border-bottom: 1px solid #ddd; padding-bottom: 0.5rem;">Skills</h2>
                    <div style="margin-top: 1rem;">
                        ${skillsArray.map(skill => `<span style="display: inline-block; background: #f0f0f0; padding: 0.3rem 0.8rem; margin: 0.2rem; border-radius: 15px; font-size: 0.9rem;">${skill}</span>`).join('')}
                    </div>
                </section>
            ` : ''}
            
            ${data.experience ? `
                <section style="margin-bottom: 2rem;">
                    <h2 style="color: #667eea; border-bottom: 1px solid #ddd; padding-bottom: 0.5rem;">Work Experience</h2>
                    <div style="margin-top: 1rem; white-space: pre-line;">${data.experience}</div>
                </section>
            ` : ''}
            
            ${data.education ? `
                <section style="margin-bottom: 2rem;">
                    <h2 style="color: #667eea; border-bottom: 1px solid #ddd; padding-bottom: 0.5rem;">Education</h2>
                    <div style="margin-top: 1rem; white-space: pre-line;">${data.education}</div>
                </section>
            ` : ''}
            
            ${data.projects ? `
                <section style="margin-bottom: 2rem;">
                    <h2 style="color: #667eea; border-bottom: 1px solid #ddd; padding-bottom: 0.5rem;">Projects</h2>
                    <div style="margin-top: 1rem; white-space: pre-line;">${data.projects}</div>
                </section>
            ` : ''}
        </div>
    `;
}

// Download as PDF
function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const resumeElement = document.getElementById('resumePreview');
    
    html2canvas(resumeElement, {
        scale: 2,
        useCORS: true
    }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        
        const imgWidth = 210;
        const pageHeight = 295;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        
        let position = 0;
        
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        
        while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }
        
        const resumeData = JSON.parse(localStorage.getItem('resumeData'));
        pdf.save(`${resumeData.fullName}_Resume.pdf`);
    });
}

// Download as Image
function downloadImage() {
    const resumeElement = document.getElementById('resumePreview');
    
    html2canvas(resumeElement, {
        scale: 2,
        useCORS: true
    }).then(canvas => {
        const link = document.createElement('a');
        const resumeData = JSON.parse(localStorage.getItem('resumeData'));
        link.download = `${resumeData.fullName}_Resume.png`;
        link.href = canvas.toDataURL();
        link.click();
    });
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Load templates on homepage
    if (document.getElementById('templateGrid')) {
        loadTemplates();
    }
    
    // Set template name on payment page
    if (window.location.pathname.includes('payment.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const templateId = urlParams.get('template');
        const template = templates.find(t => t.id == templateId);
        if (template) {
            document.getElementById('templateName').textContent = template.name;
        }
    }
    
    // Load saved data in editor
    if (document.getElementById('resumeForm')) {
        const savedData = localStorage.getItem('resumeData');
        if (savedData) {
            const data = JSON.parse(savedData);
            Object.keys(data).forEach(key => {
                const element = document.getElementById(key);
                if (element) {
                    element.value = data[key];
                }
            });
        }
    }
});
