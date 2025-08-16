  const mobileMenuBtn = document.getElementById('mobile-menu-button');
        const mobileMenuCloseBtn = document.getElementById('mobile-menu-close');
        const mobileMenu = document.getElementById('mobile-menu');
        
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
        });
        
        mobileMenuCloseBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });

        // Scroll to top button
        const scrollTopBtn = document.getElementById('scroll-top-btn');
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.remove('opacity-0', 'invisible');
                scrollTopBtn.classList.add('opacity-100', 'visible');
            } else {
                scrollTopBtn.classList.remove('opacity-100', 'visible');
                scrollTopBtn.classList.add('opacity-0', 'invisible');
            }
        });
        
        // scrollTopBtn.addEventListener('click', () => {
        //     window.scrollTo({
        //         top: 0,
        //         behavior: 'smooth'
        //     });
        // });

        // Smooth scrolling for navigation links
        // document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        //     anchor.addEventListener('click', function (e) {
        //         e.preventDefault();
                
        //         document.querySelector(this.getAttribute('href')).scrollIntoView({
        //             behavior: 'smooth'
        //         });
        //     });
        // });

        // Destination cards animation when scrolling into view
        const destinationCards = document.querySelectorAll('.destination-card');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = 1;
                }
            });
        }, { threshold: 0.1 });
        
        destinationCards.forEach(card => {
            card.style.opacity = 0;
            observer.observe(card);
        });
         const slides = document.querySelector('.slides');
        const slideItems = document.querySelectorAll('.slide');
        const indicators = document.querySelectorAll('.indicator');
        const prevBtn = document.querySelector('.prev');
        const nextBtn = document.querySelector('.next');
        let currentIndex = 0;
        const slideCount = slideItems.length;

        function updateSlider() {
            slides.style.transform = `translateX(-${currentIndex * 100}%)`;
            indicators.forEach((indicator, index) => {
                indicator.classList.toggle('active', index === currentIndex);
            });
        }

        function goToSlide(index) {
            currentIndex = (index + slideCount) % slideCount;
            updateSlider();
        }

        function nextSlide() {
            goToSlide(currentIndex + 1);
        }

        function prevSlide() {
            goToSlide(currentIndex - 1);
        }

        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => goToSlide(index));
        });
        let autotype = false;
         setInterval(nextSlide, 5000);
         function autotyper(){
            
             var typed = new Typed('#autotyper',{
                 strings:['Secure travels with awesome expreince','Your Dream Tour With us','Discover Your Next Adventure With Us'],
                 typeSpeed:90,
             });
         };
         autotyper();