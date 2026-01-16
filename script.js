document.addEventListener('DOMContentLoaded', () => {
    const translations = {
        en: {
            nav_features: "FEATURES",
            btn_download: "COMING SOON",
            hero_text: "Export your Hytale adventures to the real world. A next-generation tool for voxel creativity.",
            btn_start: "COMING SOON",
            feature_1_title: "Export to .OBJ",
            feature_1_desc: "Capture entire Orbis regions with incredible precision. Prepare models for 3D printing or rendering in seconds.",
            feature_2_title: "Hytale Integration",
            feature_2_desc: "Full compatibility with game data. Simple and intuitive interface for working with worlds.",
            tech_info: "Built with C# and Java"
        },
        ru: {
            nav_features: "ОСОБЕННОСТИ",
            btn_download: "СКОРО",
            hero_text: "Экспортируйте ваши приключения из Hytale в реальный мир. Инструмент нового поколения для воксельного творчества.",
            btn_start: "СКОРО",
            feature_1_title: "Экспорт в .OBJ",
            feature_1_desc: "Захватывайте целые регионы Орбиса с невероятной точностью. Подготовьте модель для 3D-печати или рендеринга за считанные секунды.",
            feature_2_title: "Интеграция с Hytale",
            feature_2_desc: "Полная совместимость с игровыми данными. Простой и интуитивный интерфейс для работы с мирами.",
            tech_info: "Написано на C# и Java"
        }
    };

    const setLanguage = (lang) => {
        document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById(`btn-${lang}`).classList.add('active');

        document.querySelectorAll('[data-lang]').forEach(element => {
            const key = element.getAttribute('data-lang');
            if (translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });
    };
	

    document.getElementById('btn-ru').onclick = () => setLanguage('ru');
    document.getElementById('btn-en').onclick = () => setLanguage('en');

    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    const container = document.getElementById('particles');
    for (let i = 0; i < 40; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 3 + 1 + 'px';
        p.style.width = size;
        p.style.height = size;
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = Math.random() * 10 + 10 + 's';
        p.style.animationDelay = Math.random() * 15 + 's';
        p.style.opacity = Math.random() * 0.4;
        container.appendChild(p);
    }
});