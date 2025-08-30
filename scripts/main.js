// Countdown Timer for Beta Period (10 days)
let betaEndDate = new Date();
betaEndDate.setDate(betaEndDate.getDate() + 10);

function updateCountdown() {
    const now = new Date().getTime();
    const distance = betaEndDate.getTime() - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

    if (distance < 0) {
        document.querySelector('.pricing-alert').innerHTML = '<div style="color: #f59e0b; font-weight: 600;">EARLY ADOPTER PRICING NOW ACTIVE - £500 per system</div>';
    }
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Smooth scrolling
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Purchase handlers
function purchase(type) {
    let message = '';
    
    switch(type) {
        case 'expense':
            message = '💰 Trinity Expense Manager - BETA PRICE: £200\n\n';
            message += 'You\'re getting:\n';
            message += '• Complete expense management system\n';
            message += '• 7 intelligent allocation rules\n';
            message += '• Emergency fund protection\n';
            message += '• Full source code\n\n';
            message += 'Price after beta: £500 (early) → £1,500 (standard)\n';
            message += 'You save: £1,300!';
            break;
            
        case 'mcd':
            message = '📈 MCD System - BETA PRICE: £200\n\n';
            message += 'Marketing Cost Displacement includes:\n';
            message += '• Automatic price optimization\n';
            message += '• Marketing cost coverage\n';
            message += '• Profit protection algorithms\n';
            message += '• Full source code\n\n';
            message += 'Price after beta: £500 (early) → £1,500 (standard)\n';
            message += 'You save: £1,300!';
            break;
            
        case 'rcd':
            message = '🎯 RCD System - BETA PRICE: £200\n\n';
            message += 'Returning Customer Discount includes:\n';
            message += '• Automatic loyalty tracking\n';
            message += '• Viral referral networks\n';
            message += '• Customer lifetime optimization\n';
            message += '• Full source code\n\n';
            message += 'Price after beta: £500 (early) → £1,500 (standard)\n';
            message += 'You save: £1,300!';
            break;
            
        case 'mcd-rcd':
            message = '💡 MCD + RCD Bundle - BETA PRICE: £400\n\n';
            message += 'The perfect pairing:\n';
            message += '• MCD covers your marketing costs\n';
            message += '• RCD protects loyal customers\n';
            message += '• Systems balance each other perfectly\n';
            message += '• Full source code for both\n\n';
            message += 'Bundle value: £3,000 (at standard prices)\n';
            message += 'Your price: £400\n';
            message += 'You save: £2,600!';
            break;
            
        case 'bundle':
            message = '🎯 COMPLETE TRINITY SYSTEM - BETA PRICE: £600\n\n';
            message += 'You\'re getting ALL THREE systems:\n\n';
            message += '✓ Trinity Expense Manager\n';
            message += '✓ MCD System\n';
            message += '✓ RCD System\n';
            message += '✓ Full integration support\n\n';
            message += 'Beta price: £600 (next 10 days)\n';
            message += 'Early adopter: £1,500 (next 3 months)\n';
            message += 'Standard price: £4,500\n\n';
            message += 'YOU SAVE £3,900!';
            break;
    }
    
    alert(message + '\n\n[Checkout process would begin here]');
}

function showIndividualOptions() {
    alert('BETA PRICING - Choose Your Systems:\n\n💰 Expense Manager - £200\n📈 MCD System - £200\n🎯 RCD System - £200\n\n💡 Recommended: MCD + RCD Bundle - £400\n🎯 Best Value: All 3 Systems - £600\n\nPrices increase to £500 each in 10 days!');
}

function goToTrinityPlus() {
    alert('🚀 Trinity Plus includes:\n\n• Everything in Trinity Systems\n• GARO Genetic Algorithm Optimizer\n• Advanced integration features\n• Priority support\n\n[Would redirect to Trinity Plus page]');
}

// Parallax effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const grid = document.querySelector('.grid-overlay');
    if (grid) {
        grid.style.transform = `translate(${scrolled * 0.1}px, ${scrolled * 0.1}px)`;
    }
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        nav.style.background = 'rgba(0, 0, 0, 0.7)';
    }
});