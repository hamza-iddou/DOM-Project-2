document.addEventListener('DOMContentLoaded', function() {
    const colorBox = document.getElementById('color-box');
    const changeColorBtn = document.getElementById('change-color-btn');
    const currentColorSpan = document.getElementById('current-color');
    
    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        
        return color;
    }
    
    function getRandomColorRGB() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        
        return `rgb(${r}, ${g}, ${b})`;
    }
    
    function changeColor() {
        const randomColor = getRandomColor();
        
        colorBox.style.backgroundColor = randomColor;
        
        currentColorSpan.textContent = randomColor;
        
        colorBox.classList.add('color-change');
        
        setTimeout(() => {
            colorBox.classList.remove('color-change');
        }, 500);
        
        const originalText = changeColorBtn.textContent;
        changeColorBtn.textContent = 'Color Changed!';
        
        setTimeout(() => {
            changeColorBtn.textContent = originalText;
        }, 1000);
    }
    
    changeColorBtn.addEventListener('click', changeColor);
    
    document.addEventListener('keydown', function(event) {
        if (event.code === 'Space') {
            event.preventDefault(); // Prevent spacebar from scrolling the page
            changeColor();
        }
    });
    
    function updateColorInfo() {
        const computedStyle = window.getComputedStyle(colorBox);
        const bgColor = computedStyle.backgroundColor;
        
        if (bgColor.startsWith('rgb')) {
            const rgb = bgColor.match(/\d+/g);
            const hex = '#' + rgb.map(x => {
                const hex = parseInt(x).toString(16);
                return hex.length === 1 ? '0' + hex : hex;
            }).join('');
            
            currentColorSpan.textContent = hex.toUpperCase();
        } else {
            currentColorSpan.textContent = bgColor;
        }
    }
    
    updateColorInfo();
    
    console.log('Color Changer initialized successfully!');
    console.log('Click the button or press Spacebar to change colors.');
});