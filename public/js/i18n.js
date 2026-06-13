(() => {
    const dict = {
        en: {
            'nav.about': 'About',
            'nav.projects': 'Projects',
            'nav.skills': 'Skills',
            'nav.gaming': 'Gaming',
            'nav.contact': 'Contact',
            'hero.eyebrow': 'Full-Stack Developer · Java · Freelancer',
            'hero.sub': "I'm a full-stack developer with a strong Java focus. I freelance on web and mobile projects, and I'm a gamer at heart. Welcome to my world: it's night out there, and that's exactly when the best ideas show up.",
            'hero.available': 'Available for new projects',
            'hero.scroll': 'Scroll',
            'marquee1': 'Full-Stack Developer ★ Java ★ Freelancer ★ Gamer ★ ',
            'about.index': '01 - Philosophy',
            'about.ghost': 'Philosophy',
            'about.lead': 'Beneath the <em>stars</em>',
            'about.statement': 'By day, I code, by night I play. In between, I craft experiences that live <em>somewhere between structure and emotion</em>.',
            'about.s1.idx': '01 | Observe',
            'about.s1.h': 'Observe',
            'about.s1.p': 'I always start by understanding things: the need, the context, and how everything really works. The decisions come after. Understanding comes first.',
            'about.s2.idx': '02 | Build',
            'about.s2.h': 'Build',
            'about.s2.p': 'I strip away the noise, reduce complexity, and keep what matters. Clean code, clear systems, a solid base that lasts.',
            'about.s3.idx': '03 | Polish',
            'about.s3.h': 'Polish',
            'about.s3.p': 'Form is born from clarity: rhythm, motion, careful details. This is where the technique disappears and only the experience remains.',
            'projects.index': '02 - Selected work',
            'projects.ghost': 'Projects',
            'projects.lead': 'Case <em>studies</em>',
            'case.cta': 'Explore project',
            'case.stack': 'Stack',
            'case.type': 'Type',
            'case.role': 'Role',
            'case1.label': 'platform screenshot | mockup',
            'case1.overview': 'A movie recommendation platform built on a microservices architecture. Java & Spring Boot services, an Angular front end, Kafka for event streaming and a Neo4j graph powering the recommendations.',
            'case1.type': 'Microservices',
            'case1.role': 'Full-Stack',
            'case2.label': 'social app screenshot | mockup',
            'case2.overview': 'A Facebook-like social network. A Go back end with real-time WebSockets, an Angular front end, all containerized with Docker.',
            'case2.type': 'Realtime',
            'case2.role': 'Full-Stack',
            'case3.label': 'travel app screenshot | mockup',
            'case3.overview': 'A travel management and recommendation system. A Java back end with a Neo4j graph and PostgreSQL, an Angular front end, shipped through a Jenkins & SonarQube pipeline.',
            'case3.type': 'Web App',
            'case3.role': 'Full-Stack',
            'case4.label': 'screenshot of this portfolio',
            'case4.overview': 'This very site. A motion design experience set beneath the stars, with an interactive starfield and text that scrolls and stacks into depth as you move down the page.',
            'case4.type': 'Motion | Web',
            'case4.role': 'Solo · Everything',
            'skills.index': '03 - Disciplines',
            'skills.ghost': 'Disciplines',
            'skills.lead': 'What I <em>do</em>',
            'disc1.h': 'Backend Development',
            'disc1.p': "My favorite ground. Robust services and clean APIs built with Java, Spring Boot and Java EE, plus Go or Node.js when they're the right fit. Architecture and reliability come first.",
            'disc2.h': 'Frontend & Mobile',
            'disc2.p': 'Interfaces people actually enjoy, on web and mobile. Angular and React for the web, React Native and Flutter for cross-platform apps from a single codebase.',
            'disc3.h': 'DevOps & Cloud',
            'disc3.p': 'Shipping with confidence. Containers, orchestration and clean version control so everything I build runs reliably, anywhere.',
            'gaming.index': '04 - Gaming',
            'gaming.ghost': 'Gaming',
            'gaming.lead': "The <em>player</em> side",
            'game.label': 'game screenshot',
            'game1.badge': 'FPS',
            'game1.h': 'Call of Duty: Mobile',
            'game1.p': 'Fast reflexes, on the go.',
            'game2.badge': 'Battle Royale',
            'game2.h': 'Call of Duty: Warzone',
            'game2.p': 'Last squad standing.',
            'game3.badge': 'Co-op',
            'game3.h': 'It Takes Two',
            'game3.p': 'Best played as a duo. Pure co-op joy.',
            'contact.index': '05 - Contact',
            'contact.big': "Let's work<br /><a href=\"mailto:janelaffranchis@gmail.com\">together →</a>",
            'footer': '© <span id="year"></span> <em>Franchis Janel MOKOMBA</em> - Coded beneath the stars ★',
            'splash.status': 'Preparing for liftoff…',
            'meta.title': 'Franchis Janel MOKOMBA - Full-Stack Java Developer & Freelancer',
        },
        fr: {
            'nav.about': 'À propos',
            'nav.projects': 'Projets',
            'nav.skills': 'Compétences',
            'nav.gaming': 'Gaming',
            'nav.contact': 'Contact',
            'hero.eyebrow': 'Développeur Full-Stack · Java · Freelance',
            'hero.sub': "Je suis développeur full-stack à forte orientation Java. Je travaille en freelance sur des projets web et mobile, et je suis joueur dans l'âme. Bienvenue dans mon univers : il fait nuit, et c'est souvent là que les meilleures idées arrivent.",
            'hero.available': 'Disponible pour de nouveaux projets',
            'hero.scroll': 'Défiler',
            'marquee1': "Développeur Full-Stack ★ Java ★ Freelance ★ Gamer ★ ",
            'about.index': '01 - Philosophie',
            'about.ghost': 'Philosophie',
            'about.lead': 'Sous les <em>étoiles</em>',
            'about.statement': "Le jour je code, la nuit je joue. Entre les deux, je crée des expériences qui vivent <em>quelque part entre la structure et l'émotion</em>.",
            'about.s1.idx': '01 | Observer',
            'about.s1.h': 'Observer',
            'about.s1.p': "Je commence toujours par comprendre : le besoin, le contexte, et la façon dont les choses fonctionnent vraiment. Les décisions viennent ensuite. La compréhension d'abord.",
            'about.s2.idx': '02 | Construire',
            'about.s2.h': 'Construire',
            'about.s2.p': "Je retire le bruit, je réduis la complexité, et je garde l'essentiel. Du code propre, des systèmes clairs, une base solide qui tient dans le temps.",
            'about.s3.idx': '03 | Polir',
            'about.s3.h': 'Polir',
            'about.s3.p': "La forme naît de la clarté : rythme, mouvement, détails soignés. C'est là que la technique disparaît et qu'il ne reste que l'expérience.",
            'projects.index': '02 - Projets sélectionnés',
            'projects.ghost': 'Projets',
            'projects.lead': 'Études de <em>cas</em>',
            'case.cta': 'Explorer le projet',
            'case.stack': 'Stack',
            'case.type': 'Type',
            'case.role': 'Rôle',
            'case1.label': 'capture | mockup de la plateforme',
            'case1.overview': "Une plateforme de recommandation de films bâtie sur une architecture microservices. Services Java & Spring Boot, front-end Angular, Kafka pour le streaming d'événements et un graphe Neo4j qui alimente les recommandations.",
            'case1.type': 'Microservices',
            'case1.role': 'Full-Stack',
            'case2.label': "capture | mockup de l'app sociale",
            'case2.overview': "Un réseau social à la Facebook. Un back-end Go avec des WebSockets en temps réel, un front-end Angular, le tout conteneurisé avec Docker.",
            'case2.type': 'Temps réel',
            'case2.role': 'Full-Stack',
            'case3.label': "capture | mockup de l'app de voyage",
            'case3.overview': "Un système de gestion et de recommandation de voyages. Un back-end Java avec un graphe Neo4j et PostgreSQL, un front-end Angular, livré via un pipeline Jenkins & SonarQube.",
            'case3.type': 'Application web',
            'case3.role': 'Full-Stack',
            'case4.label': 'capture de ce portfolio',
            'case4.overview': "Ce site lui-même : une expérience en motion design sous les étoiles, avec un champ d'étoiles interactif et des textes qui défilent et s'empilent en profondeur au fil du scroll.",
            'case4.type': 'Motion | Web',
            'case4.role': 'Solo · Tout',
            'skills.index': '03 - Disciplines',
            'skills.ghost': 'Disciplines',
            'skills.lead': 'Ce que je <em>fais</em>',
            'disc1.h': 'Développement Backend',
            'disc1.p': "Mon terrain de prédilection. Des services robustes et des API propres, construits avec Java, Spring Boot et Java EE, plus du Go ou du Node.js quand c'est le bon choix. L'architecture et la fiabilité avant tout.",
            'disc2.h': 'Frontend & Mobile',
            'disc2.p': "Des interfaces agréables à utiliser, sur le web et le mobile. Angular et React pour le web, React Native et Flutter pour des apps cross-platform depuis une seule base de code.",
            'disc3.h': 'DevOps & Cloud',
            'disc3.p': "Déployer en confiance. Conteneurs, orchestration et gestion de version propre pour que tout ce que je construis tourne de manière fiable, partout.",
            'gaming.index': '04 - Gaming',
            'gaming.ghost': 'Gaming',
            'gaming.lead': 'Côté <em>joueur</em>',
            'game.label': 'capture de jeu',
            'game1.badge': 'FPS',
            'game1.h': 'Call of Duty: Mobile',
            'game1.p': 'Des réflexes rapides, partout.',
            'game2.badge': 'Battle Royale',
            'game2.h': 'Call of Duty: Warzone',
            'game2.p': 'La dernière escouade debout.',
            'game3.badge': 'Co-op',
            'game3.h': 'It Takes Two',
            'game3.p': 'Encore meilleur à deux. Du pur plaisir en coopération.',
            'contact.index': '05 - Contact',
            'contact.big': "Travaillons<br /><a href=\"mailto:janelaffranchis@gmail.com\">ensemble →</a>",
            'footer': '© <span id="year"></span> <em>Franchis Janel MOKOMBA</em> - Codé sous les étoiles ★',
            'splash.status': 'Préparation du décollage…',
            'meta.title': 'Franchis Janel MOKOMBA — Développeur Full-Stack Java & Freelance',
        },
    }

    const updateYear = () => {
        const year = document.getElementById('year')
        if (!year) return
        year.textContent = (new Date().getFullYear()) === 2026 ? `2026` : `2026 - ${new Date().getFullYear()}`
    }

    function apply(lang) {
        const table = dict[lang] || dict.en
        document.documentElement.lang = lang

        if (table['meta.title']) document.title = table['meta.title']

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n')
            if (table[key] != null) el.innerHTML = table[key]
        })

        document.querySelectorAll('[data-i18n-label]').forEach((el) => {
            const key = el.getAttribute('data-i18n-label')
            if (table[key] != null) el.setAttribute('data-label', table[key])
        })

        document.querySelectorAll('[data-i18n-marquee]').forEach((el) => {
            const key = el.getAttribute('data-i18n-marquee')
            if (table[key] != null) el.innerHTML = table[key].replace(/★/g, '<span class="dot">★</span>')
        })

        document.querySelectorAll('.lang-switch button').forEach((b) => {
            const on = b.dataset.lang === lang
            b.classList.toggle('active', on)
            b.setAttribute('aria-pressed', on ? 'true' : 'false')
        })

        try { localStorage.setItem('portfolio-lang', lang); } catch (e) {}
        document.dispatchEvent(new CustomEvent('i18n:applied', { detail: { lang } }))
    }

    const saved = (function () {
        try { return localStorage.getItem('portfolio-lang') } catch (e) { return null }
    })()
    const initial = saved || 'en'

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.lang-switch button')
        if (btn) apply(btn.dataset.lang)
    })

    document.addEventListener('i18n:applied', updateYear)
    updateYear()
    apply(initial)
})()
