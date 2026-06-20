// Simple Javascript for navbar scroll effect
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 10px rgba(62, 39, 35, 0.1)';
            navbar.style.padding = '10px 0';
        } else {
            navbar.style.boxShadow = '0 2px 4px rgba(62, 39, 35, 0.05)';
            navbar.style.padding = '15px 0';
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});

// Translation Data
const translations = {
    th: {
        nav_home: "หน้าแรก",
        nav_menu: "เมนูแนะนำ",
        nav_gallery: "บรรยากาศ",
        hero_headline: "รสชาติแห่งความทรงจำ หวานหอม กลมกล่อม ทุกแก้ว",
        hero_sub: "สัมผัสความอบอุ่นสไตล์เรโทร พร้อมเสิร์ฟนมสดแท้และขนมอร่อยๆ ในบรรยากาศสุดคลาสสิก",
        hero_btn: "ดูเมนูของเรา",
        menu_header: "เมนูแนะนำ",
        menu_sub: "ความอร่อยที่ต้องลองประจำร้านแป๋วนมนัว",
        menu_1: "ปังปิ้งช็อกโกแลต",
        menu_2: "ของทอดรวมมิตร",
        menu_3: "ปังปิ้งแยมส้ม",
        menu_4: "นมชมพูเย็น",
        menu_5: "ปังปิ้งไมโลภูเขาไฟ",
        menu_6: "เฟรนช์ฟรายส์ทอด",
        menu_btn: "ดูเมนูทั้งหมด",
        gallery_header: "บรรยากาศสุดคลาสสิก",
        gallery_sub: "มุมโปรดของคุณที่แป๋วนมนัว",
        gallery_1: "มุมสบายๆ",
        gallery_2: "หน้าร้าน",
        gallery_3: "ที่นั่งชิลล์",
        gallery_4: "คลาสสิกเรโทร",
        footer_info: "ร้านแป๋วนมนัว - เติมความหวานให้ทุกวันของคุณ ด้วยเครื่องดื่มและขนมสูตรพิเศษ",
        footer_contact: "ติดต่อเรา",
        footer_address: "ที่อยู่ร้าน แป๋วนมนัว",
        footer_hours: "เปิดบริการทุกวัน 16:00 - 23:00 น.",
        footer_tel: "โทร: 08X-XXX-XXXX",
        footer_cta_title: "พร้อมสั่งความอร่อย?",
        footer_cta_1: "สั่งเดลิเวอรี่",
        footer_cta_2: "ดูแผนที่ร้าน",
        footer_copy: "&copy; 2026 แป๋วนมนัว (Paew Nom Nua). All rights reserved."
    },
    en: {
        nav_home: "Home",
        nav_menu: "Menu",
        nav_gallery: "Atmosphere",
        hero_headline: "Taste of Memories, Sweet and Mellow in Every Glass",
        hero_sub: "Experience warm retro vibes, serving 100% fresh milk and delicious toasts in a classic atmosphere.",
        hero_btn: "View Our Menu",
        menu_header: "Recommended Menu",
        menu_sub: "Must-try deliciousness at Paew Nom Nua",
        menu_1: "Chocolate Toast",
        menu_2: "Mixed Fried Snacks",
        menu_3: "Orange Jam Toast",
        menu_4: "Iced Pink Milk",
        menu_5: "Milo Volcano Toast",
        menu_6: "French Fries",
        menu_btn: "View All Menu",
        gallery_header: "Classic Atmosphere",
        gallery_sub: "Your favorite corners at Paew Nom Nua",
        gallery_1: "Cozy Corner",
        gallery_2: "Storefront",
        gallery_3: "Chill Seats",
        gallery_4: "Classic Retro",
        footer_info: "Paew Nom Nua - Sweeten your day with our special drinks and desserts.",
        footer_contact: "Contact Us",
        footer_address: "Paew Nom Nua Address",
        footer_hours: "Open daily 4:00 PM - 11:00 PM",
        footer_tel: "Tel: 08X-XXX-XXXX",
        footer_cta_title: "Ready to order?",
        footer_cta_1: "Order Delivery",
        footer_cta_2: "View Map",
        footer_copy: "&copy; 2026 Paew Nom Nua. All rights reserved."
    }
};

// Language Toggle Logic
document.addEventListener('DOMContentLoaded', () => {
    const langBtn = document.getElementById('lang-btn');
    if (!langBtn) return;
    
    let currentLang = localStorage.getItem('language') || 'th';
    
    // Apply initial language
    applyLanguage(currentLang);
    
    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'th' ? 'en' : 'th';
        localStorage.setItem('language', currentLang);
        applyLanguage(currentLang);
    });
    
    function applyLanguage(lang) {
        // Update Button text (If current is EN, button shows TH)
        langBtn.textContent = lang === 'th' ? 'EN' : 'TH';
        
        // Update all data-i18n elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                if(key === 'footer_copy') {
                    el.innerHTML = translations[lang][key];
                } else {
                    el.textContent = translations[lang][key];
                }
            }
        });
        
        // Update document language
        document.documentElement.lang = lang;
    }
});
