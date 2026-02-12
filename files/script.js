// ==========================================
// ไฟล์ JavaScript สำหรับเว็บไซต์วิทยาลัยเทคโนโลยี
// ==========================================

// รอให้ DOM โหลดเสร็จก่อนรันสคริปต์
document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // Counter Animation สำหรับตัวเลขสถิติ
    // ==========================================
    function animateCounter() {
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 วินาที
            const increment = target / (duration / 16); // 60 FPS
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    }

    // เรียกใช้ counter animation เมื่อ scroll ถึง section
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        observer.observe(statsSection);
    }

    // ==========================================
    // Smooth Scroll สำหรับลิงก์ภายใน
    // ==========================================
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

    // ==========================================
    // ฟังก์ชัน Scroll to About Section
    // ==========================================
    window.scrollToAbout = function() {
        const aboutSection = document.querySelector('#about');
        if (aboutSection) {
            aboutSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    // ==========================================
    // Mobile Menu Toggle
    // ==========================================
    const createMobileMenuToggle = () => {
        const nav = document.querySelector('.nav-menu');
        const header = document.querySelector('header');
        
        if (window.innerWidth <= 768 && nav) {
            // สร้างปุ่ม hamburger menu ถ้ายังไม่มี
            if (!document.querySelector('.menu-toggle')) {
                const menuToggle = document.createElement('button');
                menuToggle.className = 'menu-toggle';
                menuToggle.innerHTML = '☰';
                menuToggle.style.cssText = `
                    background: none;
                    border: none;
                    color: white;
                    font-size: 2rem;
                    cursor: pointer;
                    display: none;
                `;
                
                header.querySelector('.header-container').appendChild(menuToggle);
                
                menuToggle.addEventListener('click', () => {
                    nav.classList.toggle('active');
                    menuToggle.innerHTML = nav.classList.contains('active') ? '✕' : '☰';
                });
                
                // แสดงปุ่มบนมือถือ
                if (window.innerWidth <= 768) {
                    menuToggle.style.display = 'block';
                    nav.style.display = 'none';
                }
            }
        }
    };

    // ==========================================
    // Filter Staff by Department
    // ==========================================
    window.filterStaff = function() {
        const filterValue = document.getElementById('department-filter').value;
        const staffGrids = document.querySelectorAll('.staff-grid');
        
        staffGrids.forEach(grid => {
            const department = grid.getAttribute('data-department');
            
            if (filterValue === 'all' || filterValue === department) {
                grid.style.display = 'grid';
                // แสดง section title ที่เกี่ยวข้อง
                const sectionTitle = grid.previousElementSibling;
                if (sectionTitle && sectionTitle.classList.contains('section-title')) {
                    sectionTitle.style.display = 'block';
                }
            } else {
                grid.style.display = 'none';
                // ซ่อน section title
                const sectionTitle = grid.previousElementSibling;
                if (sectionTitle && sectionTitle.classList.contains('section-title')) {
                    sectionTitle.style.display = 'none';
                }
            }
        });
    };

    // ==========================================
    // Scroll Animation สำหรับ Cards
    // ==========================================
    const fadeInOnScroll = () => {
        const cards = document.querySelectorAll('.about-card, .news-card, .staff-card, .program-stat-card');
        
        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    cardObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            cardObserver.observe(card);
        });
    };

    fadeInOnScroll();

    // ==========================================
    // Highlight Active Page in Navigation
    // ==========================================
    const highlightActivePage = () => {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-menu a');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    };

    highlightActivePage();

    // ==========================================
    // Scroll to Top Button
    // ==========================================
    const createScrollToTop = () => {
        const scrollBtn = document.createElement('button');
        scrollBtn.innerHTML = '↑';
        scrollBtn.className = 'scroll-to-top';
        scrollBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
            color: white;
            border: none;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            font-size: 1.5rem;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 999;
        `;
        
        document.body.appendChild(scrollBtn);
        
        // แสดงปุ่มเมื่อ scroll ลง
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollBtn.style.opacity = '1';
                scrollBtn.style.visibility = 'visible';
            } else {
                scrollBtn.style.opacity = '0';
                scrollBtn.style.visibility = 'hidden';
            }
        });
        
        // คลิกเพื่อ scroll to top
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Hover effect
        scrollBtn.addEventListener('mouseenter', () => {
            scrollBtn.style.transform = 'translateY(-5px)';
            scrollBtn.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
        });
        
        scrollBtn.addEventListener('mouseleave', () => {
            scrollBtn.style.transform = 'translateY(0)';
            scrollBtn.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
        });
    };

    createScrollToTop();

    // ==========================================
    // Sticky Navigation
    // ==========================================
    const header = document.querySelector('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });

    // ให้ header มี transition
    if (header) {
        header.style.transition = 'transform 0.3s ease';
    }

    // ==========================================
    // Loading Animation
    // ==========================================
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });

    // ==========================================
    // Program Card Expand/Collapse (สำหรับหน้า Programs)
    // ==========================================
    const programCards = document.querySelectorAll('.program-detail-card');
    
    programCards.forEach(card => {
        const header = card.querySelector('.program-header');
        const content = card.querySelector('.program-content');
        
        if (header && content) {
            // สร้างปุ่ม toggle
            const toggleBtn = document.createElement('button');
            toggleBtn.innerHTML = '▼';
            toggleBtn.style.cssText = `
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #3498db;
                transition: transform 0.3s ease;
                margin-left: auto;
            `;
            
            header.style.cursor = 'pointer';
            header.appendChild(toggleBtn);
            
            // Default: เปิดทุกการ์ด
            content.style.maxHeight = content.scrollHeight + 'px';
            content.style.overflow = 'hidden';
            content.style.transition = 'max-height 0.3s ease';
            
            header.addEventListener('click', () => {
                if (content.style.maxHeight !== '0px') {
                    content.style.maxHeight = '0px';
                    toggleBtn.style.transform = 'rotate(-90deg)';
                } else {
                    content.style.maxHeight = content.scrollHeight + 'px';
                    toggleBtn.style.transform = 'rotate(0deg)';
                }
            });
        }
    });

    // ==========================================
    // Image Lazy Loading (ถ้ามีการใช้รูปภาพ)
    // ==========================================
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // ==========================================
    // Form Validation (สำหรับฟอร์มในอนาคต)
    // ==========================================
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = '';
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                alert('กรุณากรอกข้อมูลให้ครบถ้วน');
            }
        });
    });

    // ==========================================
    // Search Functionality (ถ้าต้องการเพิ่มในอนาคต)
    // ==========================================
    const createSearchBox = () => {
        // สามารถเพิ่มฟังก์ชันค้นหาได้ในอนาคต
    };

    // ==========================================
    // Print Friendly (ปรับแต่งการพิมพ์)
    // ==========================================
    window.addEventListener('beforeprint', () => {
        // ซ่อนส่วนที่ไม่ต้องการพิมพ์
        const hiddenElements = document.querySelectorAll('.nav-menu, footer, .cta-button');
        hiddenElements.forEach(el => {
            el.style.display = 'none';
        });
    });

    window.addEventListener('afterprint', () => {
        // แสดงส่วนที่ซ่อนไว้กลับมา
        const hiddenElements = document.querySelectorAll('.nav-menu, footer, .cta-button');
        hiddenElements.forEach(el => {
            el.style.display = '';
        });
    });

    // ==========================================
    // Accessibility Improvements
    // ==========================================
    // เพิ่ม keyboard navigation
    document.addEventListener('keydown', (e) => {
        // ESC key เพื่อปิด modal หรือ dropdown
        if (e.key === 'Escape') {
            const activeModals = document.querySelectorAll('.modal.active');
            activeModals.forEach(modal => {
                modal.classList.remove('active');
            });
        }
    });

    // ==========================================
    // Performance Monitoring
    // ==========================================
    if ('PerformanceObserver' in window) {
        const perfObserver = new PerformanceObserver((entryList) => {
            // สามารถเพิ่ม logging หรือ analytics ได้
        });
        
        perfObserver.observe({ entryTypes: ['navigation', 'resource'] });
    }

    // ==========================================
    // Console Message
    // ==========================================
    console.log('%c🎓 วิทยาลัยเทคโนโลยี', 'font-size: 20px; color: #3498db; font-weight: bold;');
    console.log('Website developed with HTML, CSS, and JavaScript');
    console.log('© 2026 All rights reserved');

});

// ==========================================
// Service Worker (สำหรับ Progressive Web App - ถ้าต้องการ)
// ==========================================
if ('serviceWorker' in navigator) {
    // navigator.serviceWorker.register('/sw.js')
    //     .then(reg => console.log('Service Worker registered', reg))
    //     .catch(err => console.log('Service Worker not registered', err));
}
