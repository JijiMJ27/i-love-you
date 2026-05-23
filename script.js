const btn = document.getElementById('decrypt-btn');
const terminal = document.getElementById('terminal-container');
const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

// ტილოს ზომებს ვასწორებთ ეკრანის ზომაზე
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const words = [];
const wordText = "I love you";
const totalWords = 300; // სიტყვების რაოდენობა (შეგიძლია გაზარდო სიხშირისთვის)
let animationStarted = false;

// გულის მათემატიკური ფორმულა (Parametric Heart Equation)
function getHeartPoint(t) {
    // ზომის მორგება ეკრანის მიხედვით
    const scale = Math.min(canvas.width, canvas.height) / 45; 
    
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
    
    return {
        x: canvas.width / 2 + x * scale,
        y: canvas.height / 2 - y * scale // Canvas-ზე Y მიმართულია ქვემოთ, ამიტომ ვაკლებთ
    };
}

// ვქმნით სიტყვების ობიექტებს
for (let i = 0; i < totalWords; i++) {
    const t = (i / totalWords) * 2 * Math.PI;
    const target = getHeartPoint(t);

    words.push({
        // საწყისი პოზიცია: ეკრანის ცენტრიდან ოდნავ გაფანტული (აფეთქების ეფექტისთვის)
        x: canvas.width / 2 + (Math.random() - 0.5) * 100,
        y: canvas.height / 2 + (Math.random() - 0.5) * 100,
        targetX: target.x,
        targetY: target.y,
        speed: 0.015 + Math.random() * 0.025, // თითოეულს განსხვავებული სიჩქარე აქვს
        fontSize: 11 + Math.random() * 9,    // სხვადასხვა ზომის ტექსტები
        // ვარდისფერი და წითელი ტონების სპექტრი
        color: `hsl(${340 + Math.random() * 20}, 100%, ${50 + Math.random() * 20}%)`
    });
}

// ანიმაციის მთავარი ციკლი
function animate() {
    if (!animationStarted) return;
    
    // ვხატავთ ნახევრადგამჭვირვალე ფონს, რაც მოძრაობისას ტოვებს კვალს (motion blur)
    ctx.fillStyle = 'rgba(13, 14, 21, 0.25)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    words.forEach(word => {
        // ლერპინგი (Lerp) - გლუვი მიახლოება საბოლოო წერტილთან
        word.x += (word.targetX - word.x) * word.speed;
        word.y += (word.targetY - word.y) * word.speed;

        ctx.fillStyle = word.color;
        ctx.font = `bold ${word.fontSize}px 'Courier New', monospace`;
        ctx.fillText(wordText, word.x, word.y);
    });

    requestAnimationFrame(animate);
}

// ფუნქცია, რომელიც იწყებს ყველაფერს
function startEffect() {
    if (animationStarted) return; // თუ უკვე ჩართულია, მეორედ აღარ იმოქმედოს
    
    // ვმალავთ ტერმინალს ეფექტურად
    terminal.style.opacity = '0';
    terminal.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        terminal.style.display = 'none';
        
        // ვაჩენთ გულს და ვიწყებთ მოძრაობას
        canvas.style.opacity = '1';
        animationStarted = true;
        animate();
    }, 600);
}

// მოვლენების მიბმა (ღილაკზე დაჭერა ან ეკრანზე ნებისმიერ ადგილას დაწკაპუნება)
btn.addEventListener('click', (e) => {
    e.stopPropagation(); // ხელს უშლის ორმაგ გაშვებას
    startEffect();
});

window.addEventListener('click', startEffect);

// თუ მომხმარებელი ეკრანის ზომას შეცვლის, გული ცენტრში დარჩეს
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    for (let i = 0; i < totalWords; i++) {
        const t = (i / totalWords) * 2 * Math.PI;
        const target = getHeartPoint(t);
        words[i].targetX = target.x;
        words[i].targetY = target.y;
    }
});