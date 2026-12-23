document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
    this.reset();
});

document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        answer.classList.toggle('active');
        
        const icon = question.querySelector('span:last-child');
        icon.textContent = answer.classList.contains('active') ? '−' : '+';
    });
});

// Функции для стрелок
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function scrollToBottom() {
    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: 'smooth'
    });
}

window.addEventListener('scroll', function() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    const scrollToBottomBtn = document.getElementById('scrollToBottom');
    const scrollPosition = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = document.body.scrollHeight;

    if (scrollPosition > 300) {
        scrollToTopBtn.classList.remove('hidden');
    } else {
        scrollToTopBtn.classList.add('hidden');
    }

    if (scrollPosition + windowHeight < documentHeight - 100) {
        scrollToBottomBtn.classList.remove('hidden');
    } else {
        scrollToBottomBtn.classList.add('hidden');
    }
});

window.addEventListener('load', function() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    scrollToTopBtn.classList.add('hidden');
});