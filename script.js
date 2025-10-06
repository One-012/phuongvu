document.addEventListener('DOMContentLoaded', function() {
    const playButton = document.getElementById('play-button');
    const startScreen = document.getElementById('start-screen');
    const decorationsContainer = document.getElementById('start-screen-decorations');
    const mainContent = document.getElementById('main-content');
    const finalScreen = document.getElementById('final-screen');
    const storyMusic = document.getElementById('story-music');
    const mainBackgroundMusic = document.getElementById('main-background-music');
    const messageElement = document.getElementById('message');
    const bgImageElement = document.getElementById('background-image');
    const flyingElementsContainer = document.getElementById('flying-elements-container');

    let typingInterval;
    
    // =================================================================
    // NỘI DUNG CHÍNH (STORY) - Dùng ảnh 1 đến 6
    // =================================================================
    const story = [
        { text: "Hôm nay là một ngày đặc biệt...", image: "images/images1.jpg", duration: 4000 },
        { text: "ngày mà một thiên thần xinh đẹp đã ra đời.", image: "images/images2.jpg", duration: 5000 },
        { text: "Chúc Mừng Sinh Nhật Bé Cừu nhé!!", image: "images/images3.jpg", duration: 4500 },
        { text: "Chúc Bé Cừu có một tuổi mới thật nhiều niềm vui.", image: "images/images4.jpg", duration: 6000 },
        { text: "Mong Trên Đường Đời Cừu Đi Chân Cứng Đá Mềm , Thuận Lợi Đạt Được Những Điều Mà Cừu Mong Muốn.", image: "images/images5.jpg", duration: 8000 },
        { text: "Và Tớ rất mong sẽ được đồng hành cùng em trên những chặng đường sắp tới.", image: "images/images6.jpg", duration: 9000 },
        { text: "Happy Birthday!", image: "images/images6.jpg", duration: 9000 }
    ];

    // NỘI DUNG MÀN HÌNH KẾT THÚC (THÊM STICKER) - Dùng ảnh 7 đến 10
    const finalMessagesAndImages = [
        { type: 'text', content: 'Our Anniversary' }, { type: 'text', content: 'You are my universe' },
        { type: 'text', content: 'I love you so much!' }, { type: 'text', content: 'Thank you for being my everything' },
        { type: 'text', content: 'There is no other' }, { type: 'text', content: 'You make my heart smile' },
        { type: 'text', content: 'Honey bunch' }, { type: 'text', content: 'You are amazing' },
        { type: 'text', content: 'My sunshine' }, { type: 'text', content: 'Love ya!' },
        { type: 'emoji', content: '❤️' }, { type: 'emoji', content: '🎂' }, { type: 'emoji', content: '💖' },
        { type: 'image', content: "images/images7.jpg" }, { type: 'image', content: "images/images8.jpg" },
        { type: 'image', content: "images/images9.jpg" }, { type: 'image', content: "images/images10.jpg" }
    ];
    // =================================================================

    function createDecorations() {
        const decorations = ['🎁', '🌸', '✨', '❤️', '🎉', '💖', '🎂'];
        setInterval(() => {
            if (startScreen.classList.contains('hidden')) return;
            const item = document.createElement('span');
            item.classList.add('decoration-item');
            item.innerText = decorations[Math.floor(Math.random() * decorations.length)];
            item.style.left = `${Math.random() * 100}vw`;
            item.style.animationDuration = `${Math.random() * 5 + 8}s`;
            item.style.fontSize = `${Math.random() * 1.5 + 1}rem`;
            item.style.animationDelay = `${Math.random() * 5}s`;
            decorationsContainer.appendChild(item);
            setTimeout(() => { item.remove(); }, 13000);
        }, 300);
    }

    let currentStoryIndex = 0;

    playButton.addEventListener('click', () => {
        startScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');
        storyMusic.play().catch(e => console.log("Lỗi phát nhạc:", e));
        startStory();
    });

    function typeWriter(text) {
        clearInterval(typingInterval);
        let i = 0;
        messageElement.innerHTML = '';
        messageElement.style.fontSize = '2rem';
        const typingSpeed = 80;
        typingInterval = setInterval(() => {
            if (i < text.length) {
                messageElement.innerHTML += text.charAt(i);
                i++;
            } else {
                clearInterval(typingInterval);
            }
        }, typingSpeed);
    }

    function playScene(scene) {
        bgImageElement.style.backgroundImage = `url('${scene.image}')`;
        bgImageElement.style.opacity = '1';
        typeWriter(scene.text);
    }

    function startStory() {
        if (currentStoryIndex >= story.length) {
            storyMusic.pause();
            mainBackgroundMusic.play().catch(e => console.log("Lỗi phát nhạc:", e));
            showFinalScreen();
            return;
        }
        const currentScene = story[currentStoryIndex];
        playScene(currentScene);
        setTimeout(() => {
            bgImageElement.style.opacity = '0';
            setTimeout(() => {
                currentStoryIndex++;
                startStory();
            }, 1500);
        }, currentScene.duration - 1500);
    }

    function createFlyingElement(item, delayMultiplier) {
        const element = document.createElement(item.type === 'text' || item.type === 'emoji' ? 'span' : 'img');
        element.classList.add('flying-item');
        
        if (item.type === 'text') {
            element.innerText = item.content;
            element.style.fontSize = `${Math.random() * 1.2 + 1}rem`;
        } else if (item.type === 'image') {
            element.src = item.content;
            element.classList.add('flying-image');
            element.style.width = `${Math.random() * 60 + 60}px`;
            element.style.height = element.style.width;
        } else if (item.type === 'emoji') { // Xử lý sticker mới
            element.innerText = item.content;
            element.classList.add('flying-emoji');
        }

        const randomXStart = Math.random() * 100 - 50; const randomYStart = Math.random() * 100 + 100;
        const randomXMid = Math.random() * 100 - 50; const randomYMid = Math.random() * 100 - 50;
        const randomZMid = Math.random() * 500 - 250; const randomXEnd = Math.random() * 100 - 50;
        const randomYEnd = Math.random() * 100 - 200; const randomRotMid = Math.random() * 360 - 180;
        const randomRotEnd = Math.random() * 360 + 180;
        element.style.setProperty('--x-start', `${randomXStart}vw`); element.style.setProperty('--y-start', `${randomYStart}vh`);
        element.style.setProperty('--x-mid', `${randomXMid}vw`); element.style.setProperty('--y-mid', `${randomYMid}vh`);
        element.style.setProperty('--z-mid', `${randomZMid}px`); element.style.setProperty('--rot-mid', `${randomRotMid}deg`);
        element.style.setProperty('--x-end', `${randomXEnd}vw`); element.style.setProperty('--y-end', `${randomYEnd}vh`);
        element.style.setProperty('--rot-end', `${randomRotEnd}deg`);
        element.style.animationDuration = `${Math.random() * 10 + 15}s`; // Thời gian bay từ 15-25s
        element.style.animationDelay = `${delayMultiplier * 0.25}s`; // Xuất hiện nhanh hơn
        flyingElementsContainer.appendChild(element);
    }

    function showFinalScreen() {
        mainContent.classList.add('hidden');
        finalScreen.classList.remove('hidden');
        finalScreen.style.opacity = '1';

        let allFinalElements = [];
        // TĂNG SỐ LƯỢNG LÊN GẤP 6 LẦN CHO DÀY ĐẶC
        for (let i=0; i < 6; i++) {
            allFinalElements = allFinalElements.concat(finalMessagesAndImages);
        }

        allFinalElements.forEach((item, index) => { createFlyingElement(item, index); });
        
        const fixedTexts = [
            { content: "Chúc mừng sinh nhật Cừu", size: '4rem', delay: 0 },
            { content: "07/10/2004", size: '2.5rem', delay: 2 },
            { content: "Phương Vũ", size: '3rem', delay: 4 }
        ];
        fixedTexts.forEach(item => {
            const span = document.createElement('span');
            span.classList.add('flying-item'); span.style.fontSize = item.size; span.innerText = item.content;
            span.style.animation = `flyAndFade 15s linear infinite`; span.style.animationDelay = `${item.delay}s`;
            span.style.zIndex = '100';
            span.style.setProperty('--x-start', '0vw'); span.style.setProperty('--y-start', '100vh');
            span.style.setProperty('--x-mid', '0vw'); span.style.setProperty('--y-mid', '0vh');
            span.style.setProperty('--z-mid', '0px'); span.style.setProperty('--rot-mid', '0deg');
            span.style.setProperty('--x-end', '0vw'); span.style.setProperty('--y-end', '-100vh');
            span.style.setProperty('--rot-end', '0deg');
            span.style.left = '50%'; span.style.transform = 'translateX(-50%)';
            flyingElementsContainer.appendChild(span);
        });
    }

    createDecorations();
});