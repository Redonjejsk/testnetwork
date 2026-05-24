document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.querySelector('.navbar');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 14, 39, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 242, 255, 0.1)';
        } else {
            navbar.style.background = 'rgba(10, 14, 39, 0.9)';
            navbar.style.boxShadow = 'none';
        }
    });

    const sections = document.querySelectorAll('section[id]');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinksItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    const statNumbers = document.querySelectorAll('.stat-number');
    const animateStats = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCount = () => {
                current += step;
                if (current < target) {
                    stat.textContent = Math.floor(current).toLocaleString();
                    requestAnimationFrame(updateCount);
                } else {
                    stat.textContent = target.toLocaleString();
                }
            };

            updateCount();
        });
    };

    const statsSection = document.querySelector('.stats');
    let statsAnimated = false;

    const observerOptions = {
        threshold: 0.5
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                animateStats();
                statsAnimated = true;
            }
        });
    }, observerOptions);

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: rgba(0, 242, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        particlesContainer.appendChild(particle);
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translate(0, 0) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translate(${Math.random() > 0.5 ? '' : '-'}${Math.random() * 100}px, -${Math.random() * 500 + 200}px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '发送中...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = '发送成功！';
                submitBtn.style.background = 'linear-gradient(135deg, #00ff88 0%, #00cc66 100%)';
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                    contactForm.reset();
                }, 2000);
            }, 1500);
        });
    }

    const serviceCards = document.querySelectorAll('.service-card');
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });

    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        cardObserver.observe(card);
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    const partnerItems = document.querySelectorAll('.partner-item');
    partnerItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        item.style.transition = 'all 0.5s ease';
    });

    const partnerObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.partner-item');
                items.forEach((item, i) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, i * 100);
                });
            }
        });
    }, { threshold: 0.2 });

    const partnersGrid = document.querySelector('.partners-grid');
    if (partnersGrid) {
        partnerObserver.observe(partnersGrid);
    }

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateParallax() {
        currentX += (mouseX - currentX) * 0.05;
        currentY += (mouseY - currentY) * 0.05;

        const particles = document.querySelectorAll('.particle');
        particles.forEach((particle, index) => {
            const speed = (index % 3 + 1) * 0.02;
            const x = (currentX - window.innerWidth / 2) * speed;
            const y = (currentY - window.innerHeight / 2) * speed;
            particle.style.transform = `translate(${x}px, ${y}px)`;
        });

        requestAnimationFrame(animateParallax);
    }

    animateParallax();

    function loadNews() {
        const news = JSON.parse(localStorage.getItem('news') || '[]');
        const newsGrid = document.getElementById('newsGrid');
        const emptyNews = document.getElementById('emptyNews');

        const publishedNews = news.filter(item => item.status === 'published');

        if (publishedNews.length === 0) {
            newsGrid.innerHTML = '';
            emptyNews.style.display = 'block';
            return;
        }

        emptyNews.style.display = 'none';
        newsGrid.innerHTML = publishedNews.map((item, index) => {
            const excerpt = item.excerpt || item.content.substring(0, 100) + '...';
            return `
                <div class="news-card" style="opacity: 0; transform: translateY(30px); transition: all 0.6s ease;" onclick="openNewsDetail(${index})">
                    <span class="news-category">${getCategoryName(item.category)}</span>
                    <h3 class="news-title">${item.title}</h3>
                    <p class="news-excerpt">${excerpt}</p>
                    <div class="news-meta">
                        <span class="news-date">${formatNewsDate(item.createdAt)}</span>
                        <a href="#" class="news-readmore">阅读更多 →</a>
                    </div>
                </div>
            `;
        }).join('');

        setTimeout(() => {
            const newsCards = document.querySelectorAll('.news-card');
            newsCards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 150);
            });
        }, 100);
    }

    function getCategoryName(category) {
        const categories = {
            company: '公司新闻',
            industry: '行业动态',
            product: '产品资讯',
            event: '活动公告'
        };
        return categories[category] || category;
    }

    function formatNewsDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    }

    function openNewsDetail(index) {
        const news = JSON.parse(localStorage.getItem('news') || '[]');
        const publishedNews = news.filter(item => item.status === 'published');
        const item = publishedNews[index];

        if (!item) return;

        const modal = document.createElement('div');
        modal.className = 'news-modal-overlay active';
        modal.innerHTML = `
            <div class="news-modal">
                <div class="news-modal-header">
                    <h2 class="news-modal-title">${item.title}</h2>
                    <button class="news-modal-close" onclick="closeNewsModal()">&times;</button>
                </div>
                <span class="news-modal-category">${getCategoryName(item.category)}</span>
                <div class="news-modal-date">发布时间：${formatNewsDate(item.createdAt)}</div>
                <div class="news-modal-content">${item.content.replace(/\n/g, '<br>')}</div>
            </div>
        `;
        document.body.appendChild(modal);

        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeNewsModal();
            }
        });
    }

    function closeNewsModal() {
        const modal = document.querySelector('.news-modal-overlay');
        if (modal) {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
    }

    loadNews();

    console.log('金文网络网站已加载完成');
});
