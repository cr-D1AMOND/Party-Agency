        document.addEventListener('DOMContentLoaded', function() {
            const filterButtons = document.querySelectorAll('.filter-btn');
            const serviceCards = document.querySelectorAll('.service-card');
            
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                    
                    const filterValue = this.getAttribute('data-filter');
                    
                    serviceCards.forEach(card => {
                        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
            
            function rotateImages() {
                const serviceImages = document.querySelectorAll('.service-image');
                
                serviceImages.forEach(container => {
                    const images = container.querySelectorAll('img');
                    if (images.length <= 1) return;
                    
                    let currentIndex = 0;
                    
                    images.forEach((img, index) => {
                        if (img.classList.contains('active')) {
                            currentIndex = index;
                        }
                    });
                    
                    images[currentIndex].classList.remove('active');
                    images[currentIndex].style.opacity = '0';
                    
                    let nextIndex = (currentIndex + 1) % images.length;
                    
                    setTimeout(() => {
                        images[nextIndex].classList.add('active');
                        images[nextIndex].style.opacity = '1';
                    }, 500);
                });
            }
            
            setInterval(rotateImages, 5000);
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