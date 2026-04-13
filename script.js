// بيانات الألوان
const colors = [
    { name: 'أحمر', english: 'Red', hex: '#FF6B6B', audio: 'red' },
    { name: 'أزرق', english: 'Blue', hex: '#4ECDC4', audio: 'blue' },
    { name: 'أصفر', english: 'Yellow', hex: '#FFD93D', audio: 'yellow' },
    { name: 'أخضر', english: 'Green', hex: '#6BCF7F', audio: 'green' },
    { name: 'بنفسجي', english: 'Purple', hex: '#9B59B6', audio: 'purple' },
    { name: 'برتقالي', english: 'Orange', hex: '#F39C12', audio: 'orange' },
    { name: 'وردي', english: 'Pink', hex: '#FF9FF3', audio: 'pink' },
    { name: 'رمادي', english: 'Gray', hex: '#95A5A6', audio: 'gray' },
    { name: 'أبيض', english: 'White', hex: '#ECF0F1', audio: 'white' },
    { name: 'أسود', english: 'Black', hex: '#2C3E50', audio: 'black' }
];

// تحميل الألوان عند بدء الصفحة
document.addEventListener('DOMContentLoaded', function() {
    const colorsGrid = document.getElementById('colorsGrid');
    
    colors.forEach((color, index) => {
        const colorCard = document.createElement('div');
        colorCard.className = 'color-card';
        colorCard.innerHTML = `
            <div class="color-swatch" style="background-color: ${color.hex}"></div>
            <div class="color-name">${color.name}</div>
            <div class="color-arabic">${color.english}</div>
        `;
        
        // إضافة تفاعل النقر
        colorCard.addEventListener('click', function() {
            document.querySelectorAll('.color-card').forEach(card => {
                card.classList.remove('active');
            });
            this.classList.add('active');
            
            // تأثير صوتي (يمكن إضافة صوت حقيقي)
            playColorSound(color.name);
        });
        
        colorsGrid.appendChild(colorCard);
    });
});

// دالة تشغيل صوت اللون (يمكن ربطها بملفات صوتية)
function playColorSound(colorName) {
    // استخدام Web Speech API للنطق
    const utterance = new SpeechSynthesisUtterance(colorName);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
    
    console.log(`لقد نقرت على: ${colorName}`);
}

// تأثير عند تحميل الصفحة
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});