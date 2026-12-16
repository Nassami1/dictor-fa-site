/**
 * Dictor-FA Website - Clean & Efficient JavaScript
 */

// ===== Translations =====
const translations = {
    fa: {
        'logo-text': 'Dictor-FA',
        'nav-features': 'ویژگی‌ها',
        'nav-how': 'نحوه کار',
        'nav-screenshots': 'تصاویر',
        'nav-video': 'ویدیو',
        'nav-download': 'دانلود',
        'nav-creator': 'سازنده',
        'hero-title': 'تبدیل گفتار به متن فارسی آفلاین',
        'hero-subtitle': 'نرم‌افزار سبک و سریع برای ویندوز',
        'hero-desc': 'با نگه داشتن کلید Ctrl راست، گفتار خود را به متن تبدیل کرده و بلافاصله در هر برنامه‌ای جایگذاری کنید. کاملا آفلاین، بدون نیاز به اینترنت، سرور یا GPU.',
        'btn-download': 'دانلود نرم‌افزار',
        'btn-github': 'گیتهاب',
        'stat-size': 'حجم',
        'stat-params': 'پارامتر',
        'stat-platform': 'پلتفرم',
        'intro-title': 'Dictor-FA چیست؟',
        'intro-p1': '<strong>Dictor-FA</strong> یک نرم‌افزار <strong>تبدیل گفتار به متن</strong> کاملا آفلاین برای ویندوز است که به صورت اختصاصی برای زبان فارسی و انگلیسی طراحی شده است.',
        'intro-p2': 'این نرم‌افزار از مدل <strong>tinyasr</strong> با معماری Zipformer2 و ۶۰ میلیون پارامتر استفاده می‌کند که به صورت کامل در فایل اجرایی embed شده است.',
        'intro-p3': 'با Dictor-FA می‌توانید در هر برنامه‌ای مانند Notepad، Telegram، مرورگرها و غیره، با نگه داشتن یک کلید، گفتار خود را به متن تبدیل کرده و بلافاصله آن را جایگذاری کنید.',
        'features-title': 'ویژگی‌های اصلی',
        'f1-title': 'دیکته آفلاین',
        'f1-desc': 'تبدیل گفتار فارسی و انگلیسی به متن بدون اینترنت',
        'f2-title': 'دیکته جهانی',
        'f2-desc': 'نگه داشتن Ctrl راست در هر برنامه‌ای',
        'f3-title': 'حالت بدون دست',
        'f3-desc': 'دوبار کلیک Ctrl چپ برای دیکته بدون دست',
        'f4-title': 'جعبه دیکته',
        'f4-desc': 'دیکته بدون نیاز به کلیدهای میانبر',
        'f5-title': 'کپسول شناور',
        'f5-desc': 'نمایش زنده موج صوتی و متن جزئی',
        'f6-title': 'جایگذاری ایمن',
        'f6-desc': 'بازیابی خودکار کلیپ‌بورد',
        'f7-title': 'تبدیل فایل صوتی',
        'f7-desc': 'پشتیبانی از WAV, MP3, M4A و...',
        'f8-title': 'مصرف کم',
        'f8-desc': 'بهینه برای سیستم‌های ضعیف',
        'how-title': 'نحوه کار',
        's1-title': 'دانلود و نصب',
        's1-desc': 'فایل نصب را دانلود و اجرا کنید',
        's2-title': 'اجرای نرم‌افزار',
        's2-desc': 'نرم‌افزار را از منوی Start اجرا کنید',
        's3-title': 'شروع دیکته',
        's3-desc': 'Ctrl راست را نگه دارید و صحبت کنید',
        's4-title': 'تنظیمات',
        's4-desc': 'از طریق سینی سیستم تنظیمات را تغییر دهید',
        'screenshots-title': 'تصاویر نرم‌افزار',
        'screenshot-1': 'رابط کاربری اصلی',
        'screenshot-2': 'تنظیمات',
        'screenshot-3': 'کپسول شناور',
        'screenshot-4': 'مقایسه',
        'video-title': 'ویدیوی معرفی',
        'video-error': 'مرورگر شما از ویدیو پشتیبانی نمی‌کند',
        'download-title': 'دانلود',
        'd1-title': 'نصب کننده',
        'd1-desc': 'نصب آسان، بدون نیاز به ادمین',
        'd1-btn': 'دانلود نصب کننده',
        'd2-title': 'نسخه قابل حمل',
        'd2-desc': 'فایل اجرایی واحد، بدون نصب',
        'd2-btn': 'دانلود نسخه قابل حمل',
        'link-github': 'گیتهاب',
        'link-releases': 'تمام نسخه‌ها',
        'link-license': 'مجوز',
        'creator-title': 'سازنده',
        'creator-desc': 'Dictor-FA توسط حسن صمیمی (Nassami) توسعه یافته است.',
        'creator-btn': 'صفحه سازنده',
        'footer-title': 'Dictor-FA',
        'footer-desc': 'تبدیل گفتار به متن فارسی آفلاین',
        'footer-features': 'ویژگی‌ها',
        'footer-download': 'دانلود',
        'footer-github': 'گیتهاب',
        'copyright': '© 2024 Dictor-FA. GPL-3.0-or-later'
    },
    en: {
        'logo-text': 'Dictor-FA',
        'nav-features': 'Features',
        'nav-how': 'How It Works',
        'nav-screenshots': 'Screenshots',
        'nav-video': 'Video',
        'nav-download': 'Download',
        'nav-creator': 'Creator',
        'hero-title': 'Offline Persian Speech-to-Text',
        'hero-subtitle': 'Lightweight and fast software for Windows',
        'hero-desc': 'Hold Right-Ctrl to convert speech to text and paste it in any application. Completely offline, no internet, server, or GPU required.',
        'btn-download': 'Download',
        'btn-github': 'GitHub',
        'stat-size': 'Size',
        'stat-params': 'Parameters',
        'stat-platform': 'Platform',
        'intro-title': 'What is Dictor-FA?',
        'intro-p1': '<strong>Dictor-FA</strong> is a completely offline speech-to-text software for Windows, specifically designed for Persian and English languages.',
        'intro-p2': 'This software uses the <strong>tinyasr</strong> model with Zipformer2 architecture and 60 million parameters, fully embedded in the executable.',
        'intro-p3': 'With Dictor-FA, you can convert speech to text in any application like Notepad, Telegram, browsers, etc., by holding a key.',
        'features-title': 'Key Features',
        'f1-title': 'Offline Dictation',
        'f1-desc': 'Convert Persian & English speech to text offline',
        'f2-title': 'Global Hotkey',
        'f2-desc': 'Hold Right-Ctrl in any application',
        'f3-title': 'Hands-Free Mode',
        'f3-desc': 'Double-tap Left-Ctrl for hands-free dictation',
        'f4-title': 'Dictate Box',
        'f4-desc': 'Dictate without hotkeys',
        'f5-title': 'Floating Pill',
        'f5-desc': 'Live audio waveform and partial text',
        'f6-title': 'Safe Paste',
        'f6-desc': 'Automatic clipboard restore',
        'f7-title': 'Audio File Conversion',
        'f7-desc': 'Supports WAV, MP3, M4A and more',
        'f8-title': 'Low Resource',
        'f8-desc': 'Optimized for low-end systems',
        'how-title': 'How It Works',
        's1-title': 'Download & Install',
        's1-desc': 'Download and run the installer',
        's2-title': 'Run Software',
        's2-desc': 'Run from Start menu',
        's3-title': 'Start Dictating',
        's3-desc': 'Hold Right-Ctrl and speak',
        's4-title': 'Settings',
        's4-desc': 'Customize via system tray',
        'screenshots-title': 'Screenshots',
        'screenshot-1': 'Main Interface',
        'screenshot-2': 'Settings',
        'screenshot-3': 'Floating Pill',
        'screenshot-4': 'Comparison',
        'video-title': 'Introduction Video',
        'video-error': 'Your browser does not support video',
        'download-title': 'Download',
        'd1-title': 'Setup Installer',
        'd1-desc': 'Easy installation, no admin required',
        'd1-btn': 'Download Installer',
        'd2-title': 'Portable Version',
        'd2-desc': 'Single executable, no installation',
        'd2-btn': 'Download Portable',
        'link-github': 'GitHub',
        'link-releases': 'All Releases',
        'link-license': 'License',
        'creator-title': 'Creator',
        'creator-desc': 'Dictor-FA is developed by Hassan Samimi (Nassami).',
        'creator-btn': 'Creator Page',
        'footer-title': 'Dictor-FA',
        'footer-desc': 'Offline Persian speech-to-text for Windows',
        'footer-features': 'Features',
        'footer-download': 'Download',
        'footer-github': 'GitHub',
        'copyright': '© 2024 Dictor-FA. GPL-3.0-or-later'
    }
};

// ===== State =====
const state = {
    lang: 'fa',
    theme: 'light'
};

// ===== Elements =====
const el = {
    html: document.documentElement,
    body: document.body,
    header: document.querySelector('.header'),
    backToTop: document.getElementById('back-to-top'),
    themeToggle: document.getElementById('theme-toggle'),
    themeIcon: document.getElementById('theme-icon')
};

// ===== Initialize =====
function init() {
    // Load saved preferences
    const savedLang = localStorage.getItem('dictor-fa-lang');
    if (savedLang && ['fa', 'en'].includes(savedLang)) state.lang = savedLang;
    
    const savedTheme = localStorage.getItem('dictor-fa-theme');
    if (savedTheme && ['light', 'dark'].includes(savedTheme)) {
        state.theme = savedTheme;
    } else {
        state.theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    
    // Apply
    setLanguage(state.lang);
    setTheme(state.theme);
    
    // Setup listeners
    setupListeners();
    
    // Initialize Lucide
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

// ===== Set Language =====
function setLanguage(lang) {
    state.lang = lang;
    localStorage.setItem('dictor-fa-lang', lang);
    
    el.html.lang = lang;
    el.body.classList.toggle('ltr', lang === 'en');
    el.body.classList.toggle('rtl', lang === 'fa');
    
    // Update all translatable elements
    const trans = translations[lang];
    document.querySelectorAll('[id]').forEach(el => {
        const id = el.id;
        if (trans[id]) el.innerHTML = trans[id];
    });
    
    // Update lang buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}

// ===== Set Theme =====
function setTheme(theme) {
    state.theme = theme;
    localStorage.setItem('dictor-fa-theme', theme);
    el.html.setAttribute('data-theme', theme);
    updateThemeIcon();
}

// ===== Toggle Theme =====
function toggleTheme() {
    setTheme(state.theme === 'light' ? 'dark' : 'light');
}

// ===== Update Theme Icon =====
function updateThemeIcon() {
    if (el.themeIcon) {
        el.themeIcon.setAttribute('data-lucide', state.theme === 'light' ? 'sun' : 'moon');
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }
}

// ===== Setup Listeners =====
function setupListeners() {
    // Language switch
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.dataset.lang !== state.lang) setLanguage(btn.dataset.lang);
        });
    });
    
    // Theme toggle
    if (el.themeToggle) {
        el.themeToggle.addEventListener('click', toggleTheme);
    }
    
    // System theme change
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (!localStorage.getItem('dictor-fa-theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
    
    // Scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY > 50;
        el.header.classList.toggle('scrolled', scrolled);
        el.backToTop.classList.toggle('visible', window.scrollY > 300);
    });
    
    // Back to top
    if (el.backToTop) {
        el.backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(a.getAttribute('href'));
            if (target) {
                const offset = 80;
                const y = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
        });
    });
}

// ===== Initialize on DOM Load =====
document.addEventListener('DOMContentLoaded', init);
