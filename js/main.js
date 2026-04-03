document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Logic
    const nav = document.querySelector('nav');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = mobileMenuBtn.querySelector('.menu-icon');
    const closeIcon = mobileMenuBtn.querySelector('.close-icon');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('glass-card', 'py-3');
            nav.classList.remove('py-6');
        } else {
            nav.classList.remove('glass-card', 'py-3');
            nav.classList.add('py-6');
        }
    });

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        menuIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
    });

    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        });
    });

    // 2. Typewriter Effect
    const roles = [
        'Computer Engineering Student',
        'Full-Stack Developer',
        'Mobile App Creator',
        'UI/UX Designer',
    ];
    let currentRoleIndex = 0;
    let currentText = '';
    let isDeleting = false;
    const typewriterElement = document.getElementById('typewriter');

    function type() {
        const fullText = roles[currentRoleIndex];
        
        if (isDeleting) {
            currentText = fullText.substring(0, currentText.length - 1);
        } else {
            currentText = fullText.substring(0, currentText.length + 1);
        }

        typewriterElement.textContent = currentText;

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && currentText === fullText) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && currentText === '') {
            isDeleting = false;
            currentRoleIndex = (currentRoleIndex + 1) % roles.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }
    type();

    // 3. Scroll Reveal Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // If it's a skill bar, trigger the animation
                if (entry.target.classList.contains('skill-bar-fill')) {
                    entry.target.classList.add('animate');
                }
                // Optional: Stop observing after it becomes visible
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up, .scale-in, .slide-left, .slide-right').forEach(el => {
        observer.observe(el);
    });

    // 4. Skills Category Logic
    const skillCategories = document.querySelectorAll('.skill-category-btn');
    const skillDisplay = document.getElementById('skill-display-container');
    const skillTitle = document.getElementById('skill-category-title');
    const skillBars = document.getElementById('skill-bars-list');

    const skillsData = {
        'Frontend': [
            { name: 'React', level: 90 },
            { name: 'TypeScript', level: 85 },
            { name: 'Next.js', level: 80 },
            { name: 'Tailwind CSS', level: 95 },
            { name: 'HTML/CSS', level: 95 },
        ],
        'Mobile': [
            { name: 'React Native', level: 85 },
            { name: 'Expo', level: 80 },
            { name: 'Mobile UI', level: 88 },
            { name: 'App Logic', level: 82 },
        ],
        'Design': [
            { name: 'Figma', level: 90 },
            { name: 'UI Design', level: 85 },
            { name: 'UX Research', level: 75 },
            { name: 'Prototyping', level: 88 },
        ],
        'Backend': [
            { name: 'Node.js', level: 75 },
            { name: 'REST APIs', level: 80 },
            { name: 'PostgreSQL', level: 70 },
            { name: 'Firebase', level: 78 },
        ],
    };

    function updateSkills(category) {
        skillTitle.textContent = `{ ${category.toLowerCase()}_skills }`;
        skillBars.innerHTML = '';
        
        skillsData[category].forEach((skill, index) => {
            const skillItem = document.createElement('div');
            skillItem.className = 'space-y-2';
            skillItem.innerHTML = `
                <div class="flex justify-between font-mono text-sm">
                    <span>${skill.name}</span>
                    <span class="text-muted-foreground">${skill.level}%</span>
                </div>
                <div class="skill-bar h-2">
                    <div class="skill-bar-fill animate" style="width: ${skill.level}%; transition-delay: ${index * 100}ms;"></div>
                </div>
            `;
            skillBars.appendChild(skillItem);
        });
    }

    skillCategories.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            skillCategories.forEach(b => b.classList.remove('bg-primary', 'text-primary-foreground', 'glow-primary'));
            skillCategories.forEach(b => b.classList.add('bg-card', 'border', 'border-border'));
            
            btn.classList.add('bg-primary', 'text-primary-foreground', 'glow-primary');
            btn.classList.remove('bg-card', 'border', 'border-border');
            
            updateSkills(btn.dataset.category);
        });
    });

    // 5. Contact Form Logic
    const contactForm = document.getElementById('contact-form');
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const originalContent = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <div class="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
            Sending...
        `;

        // Simulate submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        submitBtn.innerHTML = `
            <span class="text-green-400">✓</span>
            Message Sent!
        `;

        contactForm.reset();

        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalContent;
        }, 3000);
    });
});
