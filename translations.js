/**
 * translations.js
 * Multi-language support: English, Punjabi (ਪੰਜਾਬੀ), Hindi (हिंदी)
 */

const translations = {
    en: {
        'nav-home': 'Home', 'nav-levels': 'Levels', 'nav-leaderboard': 'Leaderboard',
        'nav-ecostore': 'EcoStore', 'nav-quiz': 'Daily Quiz',
        'hero-title': "Save Punjab's Environment",
        'hero-subtitle': 'Join thousands of students across Punjab in our gamified environmental learning platform. Complete tasks, earn EcoCash, and make a real difference!',
        'enroll-school': '🏫 Enroll Your School', 'create-profile': '👤 Create Student Profile',
        'level1-title': 'Level 1: Getting Started', 'level1-subtitle': 'Complete basic environmental tasks to unlock Level 2',
    },
    pa: {
        'nav-home': 'ਘਰ', 'nav-levels': 'ਪੱਧਰ', 'nav-leaderboard': 'ਲੀਡਰਬੋਰਡ',
        'nav-ecostore': 'ਈਕੋਸਟੋਰ', 'nav-quiz': 'ਰੋਜ਼ਾਨਾ ਕੁਇਜ਼',
        'hero-title': 'ਪੰਜਾਬ ਦੇ ਵਾਤਾਵਰਣ ਨੂੰ ਬਚਾਓ',
        'hero-subtitle': 'ਸਾਡੇ ਗੇਮੀਫਾਈਡ ਵਾਤਾਵਰਣ ਸਿੱਖਿਆ ਪਲੇਟਫਾਰਮ ਵਿੱਚ ਪੰਜਾਬ ਭਰ ਦੇ ਹਜ਼ਾਰਾਂ ਵਿਦਿਆਰਥੀਆਂ ਨਾਲ ਜੁੜੋ।',
        'enroll-school': '🏫 ਆਪਣਾ ਸਕੂਲ ਦਾਖਲ ਕਰੋ', 'create-profile': '👤 ਵਿਦਿਆਰਥੀ ਪ੍ਰੋਫਾਈਲ ਬਣਾਓ',
        'level1-title': 'ਪੱਧਰ 1: ਸ਼ੁਰੂਆਤ', 'level1-subtitle': 'ਪੱਧਰ 2 ਅਨਲਾਕ ਕਰਨ ਲਈ ਬੁਨਿਆਦੀ ਵਾਤਾਵਰਣ ਕੰਮ ਪੂਰੇ ਕਰੋ',
    },
    hi: {
        'nav-home': 'होम', 'nav-levels': 'स्तर', 'nav-leaderboard': 'लीडरबोर्ड',
        'nav-ecostore': 'इकोस्टोर', 'nav-quiz': 'दैनिक क्विज',
        'hero-title': 'पंजाब के पर्यावरण को बचाएं',
        'hero-subtitle': 'हमारे गेमिफाइड पर्यावरण शिक्षा प्लेटफॉर्म में पंजाब भर के हजारों छात्रों के साथ जुड़ें।',
        'enroll-school': '🏫 अपना स्कूल नामांकित करें', 'create-profile': '👤 छात्र प्रोफाइल बनाएं',
        'level1-title': 'स्तर 1: शुरुआत', 'level1-subtitle': 'स्तर 2 अनलॉक करने के लिए बुनियादी पर्यावरण कार्य पूरे करें',
    }
};

function switchLanguage(lang) {
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang]?.[key]) el.textContent = translations[lang][key];
    });
    document.documentElement.lang = lang;
}
