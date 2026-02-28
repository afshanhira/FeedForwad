document.addEventListener('DOMContentLoaded', () => {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    /**
     * Counter Animation
     */
    const counterElement = document.querySelector('.counter-value');
    if (counterElement) {
        let count = 0;
        const target = 1240;
        const speed = 2000; // 2 seconds
        const increment = target / (speed / 16); // 60fps

        const updateCount = () => {
            count += increment;
            if (count < target) {
                counterElement.innerText = Math.floor(count).toLocaleString() + ' Kg';
                requestAnimationFrame(updateCount);
            } else {
                counterElement.innerText = target.toLocaleString() + ' Kg';
            }
        };
        updateCount();
    }

    /**
     * Tab Switching Logic
     */
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Skip if already active
            if (button.classList.contains('active')) return;

            // Update button states
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Find current and next contents
            const currentContent = document.querySelector('.tab-content.active');
            const nextContent = document.getElementById(targetTab);

            if (currentContent) {
                currentContent.style.opacity = '0';
                currentContent.style.transform = 'translateY(20px)';

                setTimeout(() => {
                    currentContent.classList.remove('active');
                    nextContent.classList.add('active');
                    // Reset inline styles to allow CSS animation to take over
                    nextContent.style.opacity = '';
                    nextContent.style.transform = '';
                }, 300);
            }
        });
    });

    /**
     * Add some interactive parallax effect to the floating card
     */
    const floatingCard = document.querySelector('.floating-counter');
    document.addEventListener('mousemove', (e) => {
        if (!floatingCard) return;
        const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 50;

        if (window.innerWidth > 1024) {
            floatingCard.style.transform = `translate(${xAxis}px, ${yAxis}px)`;
        }
    });

    /**
     * CTA Button Micro-interactions
     */
    const mainCta = document.querySelectorAll('.cta-large');
    mainCta.forEach(cta => {
        cta.addEventListener('mouseenter', () => {
            cta.style.letterSpacing = '1px';
        });
        cta.addEventListener('mouseleave', () => {
            cta.style.letterSpacing = 'normal';
        });
    });

    // Re-initialize icons just in case
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});
