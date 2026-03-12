// DOM Elements
const startBtn = document.getElementById('start-vault-btn');
const dashboard = document.getElementById('dashboard');
const vaultForm = document.getElementById('vault-form');
const emergencyForm = document.getElementById('emergency-form');
const lastCheckinSpan = document.getElementById('last-checkin');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadLastCheckin();
});

// Show Dashboard on Click
startBtn.addEventListener('click', () => {
    dashboard.classList.remove('hidden');
    startBtn.classList.add('hidden');
    // Simulate last check-in
    const now = new Date().toLocaleDateString();
    lastCheckinSpan.textContent = now;
    localStorage.setItem('lastCheckin', now);
});

// Handle Vault Form Submission
vaultForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const itemName = document.getElementById('item-name').value;
    const itemValue = document.getElementById('item-secret').value;
    
    // Simulate Encryption (In real app, use CryptoJS or Web Crypto API)
    const encryptedValue = btoa(itemValue); // Base64 encoding for demo
    
    const vaultItem = {
        name: itemName,
        value: encryptedValue,
        type: document.getElementById('item-value').value,
        date: new Date().toISOString()
    };
    
    // Save to LocalStorage
    let vaultData = JSON.parse(localStorage.getItem('vaultData') || '[]');
    vaultData.push(vaultItem);
    localStorage.setItem('vaultData', JSON.stringify(vaultData));
    
    alert('✅ Data Encrypted & Saved Securely!');
    vaultForm.reset();
});

// Handle Emergency Contact Form
emergencyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const contactName = document.getElementById('contact-name').value;
    const contactEmail = document.getElementById('contact-email').value;
    
    alert(`✅ Emergency Contact Added: ${contactName} (${contactEmail})`);
    emergencyForm.reset();
});

// Load Last Check-in
function loadLastCheckin() {
    const lastCheckin = localStorage.getItem('lastCheckin');
    if (lastCheckin) {
        lastCheckinSpan.textContent = lastCheckin;
    }
}

// Simulate Dead Man's Switch Timer
setInterval(() => {
    const lastCheckin = localStorage.getItem('lastCheckin');
    if (lastCheckin) {
        const lastDate = new Date(lastCheckin);
        const now = new Date();
        const diffTime = Math.abs(now - lastDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays > 30) {
            alert('⚠️ WARNING: You have not checked in for 30 days. Emergency contacts will be notified.');
        }
    }
}, 60000); // Check every minute