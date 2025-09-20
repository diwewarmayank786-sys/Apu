document.addEventListener('DOMContentLoaded', () => {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const nameInput = document.getElementById('name-input');
    const submitNameBtn = document.getElementById('submit-name-btn');
    const audio = document.getElementById('birthday-audio');
    let friendName = '';

    const showSlide = (index) => {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
    };

    const nextSlide = () => {
        if (currentSlide < slides.length - 1) {
            currentSlide++;
            showSlide(currentSlide);
            if (currentSlide === slides.length - 1) {
                setupCarousel();
            }
        }
    };
    window.nextSlide = nextSlide;

    // --- Slide 1: Name Prompt Logic ---
    submitNameBtn.addEventListener('click', () => {
        friendName = nameInput.value.trim() || 'Gorgeous';
        document.querySelectorAll('.friend-name').forEach(span => {
            span.textContent = friendName;
        });
        audio.play().catch(error => console.log("Audio autoplay was prevented."));
        nextSlide();
        startTypewriter();
    });
    
    // --- Slide 2: Typewriter Logic ---
    const startTypewriter = () => {
        const messages = [
            "You shine brighter every day ✨",
            "Do you know what makes today extra special?",
            "It's your birthday! 🥳",
            "Today, I wish you a year filled with laughter, love, and happiness.",
            "Remember, you deserve every happiness in the world. ❤️"
        ];
        const messageElement = document.getElementById('typed-message');
        const revealBtn = document.getElementById('reveal-surprise-btn');
        let messageIndex = 0;

        const typeMessage = () => {
            if (messageIndex >= messages.length) {
                revealBtn.style.display = 'inline-block';
                return;
            }
            let text = messages[messageIndex];
            let charIndex = 0;
            messageElement.innerHTML = '';
            
            const typingInterval = setInterval(() => {
                if (charIndex < text.length) {
                    messageElement.innerHTML += text.charAt(charIndex);
                    charIndex++;
                } else {
                    clearInterval(typingInterval);
                    setTimeout(() => {
                        messageIndex++;
                        typeMessage();
                    }, 1500);
                }
            }, 50);
        };
        typeMessage();
    };

    // --- LAST Slide: Carousel Logic ---
    const setupCarousel = () => {
        const carousel = document.querySelector('.carousel');
        const items = document.querySelectorAll('.carousel-item');
        const numItems = items.length;
        const angle = 360 / numItems;
        // UPDATED: Increased radius to give more space for the 15 images
        const radius = 400; 

        items.forEach((item, i) => {
            const rotation = i * angle;
            item.style.transform = `rotateY(${rotation}deg) translateZ(${radius}px)`;
        });
    };
    
    // Initialize
    showSlide(currentSlide);
});