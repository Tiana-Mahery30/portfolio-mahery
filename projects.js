/* ==========================================================
   PROJECTS — données + cartes + modale (galerie)
   Pour ajouter un projet : copier un objet dans PROJECTS.
   `featured: true` = visible d'emblée ; sinon il apparaît
   après un clic sur "VIEW ALL PROJECT".
   `links` : [{ label: 'Live demo', url: '...' }, { label: 'GitHub', url: '...' }]
   ========================================================== */
(function () {
    'use strict';

    const P = 'img/projects/';

    /* ---------- mapping nom d'outil -> classe Devicon ---------- */
    const DEVICON = {
        // Frontend
        'HTML5 / CSS3':     'devicon-html5-plain colored',
        'HTML':             'devicon-html5-plain colored',
        'CSS':              'devicon-css3-plain colored',
        'JavaScript':       'devicon-javascript-plain colored',
        'Tailwind':         'devicon-tailwindcss-plain colored',
        'Tailwind CSS':     'devicon-tailwindcss-plain colored',
        'React':            'devicon-react-original colored',
        'Angular':          'devicon-angularjs-plain colored',
        'Chart.js':         'devicon-chartjs-plain colored',
        'Leaflet':          'devicon-leaflet-plain colored',
        'Leaflet.js':       'devicon-leaflet-plain colored',
        'Leaflet.js + OpenStreetMap': 'devicon-leaflet-plain colored',
        'Flutter':          'devicon-flutter-plain colored',
        'Flutter (Dart)':   'devicon-flutter-plain colored',
        'Dart':             'devicon-dart-plain colored',

        // Backend
        'Python':           'devicon-python-plain colored',
        'Python 3.12':      'devicon-python-plain colored',
        'FastAPI':          'devicon-fastapi-plain colored',
        'SQLAlchemy':       'devicon-sqlalchemy-plain colored',
        'SQLAlchemy / SQLite': 'devicon-sqlite-plain colored',
        'PostgreSQL':       'devicon-postgresql-plain colored',
        'SQLite':           'devicon-sqlite-plain colored',
        'MySQL':            'devicon-mysql-plain colored',
        'PHP':              'devicon-php-plain colored',
        'Express':          'devicon-express-original colored',
        'Pydantic':         'devicon-pydantic-plain colored',
        'JWT (python-jose)':'devicon-jwt-plain colored',
        'JWT / Bcrypt':     'devicon-jwt-plain colored',
        'Firebase':         'devicon-firebase-plain colored',
        'Firebase (Firestore, Auth, Storage)': 'devicon-firebase-plain colored',
        'Firebase Admin':   'devicon-firebase-plain colored',
        'Firebase JS SDK':  'devicon-firebase-plain colored',

        // IoT / embedded
        'ESP32':            'devicon-embeddedc-plain colored',
        'C++ / Arduino':    'devicon-cplusplus-plain colored',
        'Arduino':          'devicon-arduino-plain colored',
        'MQTT / Mosquitto': 'devicon-mqtt-plain colored',
        'MQTT':             'devicon-mqtt-plain colored',

        // Data / AI
        'scikit-learn':     'devicon-scikitlearn-plain colored',
        'Groq API':         'devicon-openai-plain colored',
        'ReportLab':        'devicon-python-plain colored',

        // Tools
        'Git / GitHub':     'devicon-git-plain colored',
        'Git':              'devicon-git-plain colored',
        'VS Code':          'devicon-vscode-plain colored',
        'Ubuntu 24.04':     'devicon-ubuntu-plain colored',
        'Docker':           'devicon-docker-plain colored',
        'Vercel':           'devicon-vercel-original colored',
        'Postman':          'devicon-postman-plain colored',
        'Figma':            'devicon-figma-plain colored'
    };

    function deviconFor(name) {
        return DEVICON[name] || null;
    }

    const PROJECTS = [
        {
            id: 'domotia',
            featured: true,
            title: 'DOMOTIA',
            subtitle: 'Smart home monitoring & control system',
            category: 'IoT · Full-stack · Internship at NTech-Consulting',
            summary: 'Centralized platform to monitor, control and automate a home: ESP32 sensors, real-time dashboard, RFID access and an AI assistant.',
            description: [
                'Complete home automation system built during my internship at NTech-Consulting (Antananarivo), replacing separate management of household equipment with one platform for monitoring, remote control and automation.',
                'Two roles: the Parent/Admin manages accounts, automation thresholds and scenarios, while family members monitor the house and control devices from a responsive web interface. It includes real-time environmental tracking, push and e-mail notifications, RFID access control and a natural-language AI assistant.'
            ],
            highlights: [
                'MQTT communication between the ESP32 and the backend through an authenticated local Mosquitto broker (latency < 100 ms)',
                'FastAPI backend with JWT authentication and role management (Parent / Member)',
                'Live dashboard updates over WebSockets, no page reload',
                'AI control in natural language via Groq API and function calling',
                'scikit-learn: linear regression (temperature prediction) and Isolation Forest (anomaly detection)',
                'Weekly PDF reports (ReportLab) enriched with AI semantic analysis',
                'Secure remote access with Tailscale (WireGuard VPN), no open port',
                'Modular architecture (13 API routers), soft delete, 38 functional and integration tests (100% pass)'
            ],
            stack: {
                'Embedded (IoT)': ['ESP32', 'C++ / Arduino', 'Wokwi', 'DHT22', 'PIR', 'LDR', 'Rain sensor', 'RFID MFRC522', 'Servos', 'MQTT / Mosquitto'],
                'Backend': ['Python 3.12', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Alembic', 'Pydantic', 'JWT / Bcrypt', 'Paho-MQTT', 'WebSocket', 'Firebase Admin', 'SMTP', 'Groq API', 'scikit-learn', 'ReportLab'],
                'Frontend': ['HTML5 / CSS3', 'JavaScript', 'Chart.js', 'Firebase JS SDK'],
                'Tools': ['VS Code', 'Git / GitHub', 'Ubuntu 24.04', 'Uvicorn', 'Tailscale']
            },
            tags: ['ESP32', 'MQTT', 'FastAPI', 'PostgreSQL', 'scikit-learn', 'Groq API'],
            links: [],
            images: [
                { src: P + 'domotia/dashboard.webp', alt: 'DOMOTIA dashboard with live sensor data and temperature prediction chart', caption: 'Real-time dashboard with temperature & humidity prediction' },
                { src: P + 'domotia/assistant-ia.webp', alt: 'DOMOTIA AI assistant executing commands in natural language', caption: 'AI assistant: natural-language control and PDF report generation' },
                { src: P + 'domotia/actuators.webp', alt: 'DOMOTIA actuator control panel', caption: 'Remote control of door, lights, window and fan' },
                { src: P + 'domotia/mobile-dashboard.webp', alt: 'DOMOTIA dashboard on mobile', caption: 'Responsive dashboard (mobile)', portrait: true },
                { src: P + 'domotia/mobile-assistant-ia.webp', alt: 'DOMOTIA AI assistant on mobile', caption: 'AI assistant (mobile)', portrait: true },
                { src: P + 'domotia/mobile-actuators.webp', alt: 'DOMOTIA actuator control on mobile', caption: 'Actuator control (mobile)', portrait: true },
                { src: P + 'domotia/mobile-rfid.webp', alt: 'DOMOTIA RFID access history on mobile', caption: 'RFID access control (mobile)', portrait: true },
                { src: P + 'domotia/mobile-menu.webp', alt: 'DOMOTIA navigation menu on mobile', caption: 'Navigation menu (mobile)', portrait: true },
                { src: P + 'domotia/mobile-login.webp', alt: 'DOMOTIA login screen on mobile', caption: 'Login (mobile)', portrait: true }
            ]
        },
        {
            id: 'lima',
            featured: true,
            title: 'LIMA Maintenance',
            subtitle: 'IT interventions management & tracking',
            category: 'Full-stack web app · Client: LIMA GROUP',
            summary: 'Replaces Excel and WhatsApp with one platform to track IT equipment and repair interventions, with live notifications and PDF/CSV reports.',
            description: [
                'Full-stack web application developed for LIMA GROUP (construction and building-materials company in Antananarivo) to replace manual management with Excel and WhatsApp by a centralized platform for the IT fleet and technical interventions.',
                'Two roles: employees report breakdowns with photos through a simple interface, while the technician manages the full lifecycle of each intervention (diagnosis, repair, closing) from a dedicated dashboard, with strict equipment tracking and an analytics module.'
            ],
            highlights: [
                'REST API with JWT authentication and role management (Employee / Technician)',
                'Real-time notifications over WebSocket',
                'Image upload for breakdown and equipment photos',
                'Interactive dashboard (Chart.js) with PDF (ReportLab) and CSV exports',
                'Modular architecture (13 API routers) and soft delete for data integrity'
            ],
            stack: {
                'Backend': ['FastAPI', 'SQLAlchemy / SQLite', 'Pydantic', 'JWT (python-jose)', 'Bcrypt', 'WebSocket', 'ReportLab'],
                'Frontend': ['HTML5 / CSS3', 'Tailwind CSS', 'JavaScript', 'Chart.js', 'Lucide Icons'],
                'Tools & deployment': ['VS Code', 'Git / GitHub', 'Uvicorn', 'Bash & Batch scripts']
            },
            tags: ['FastAPI', 'SQLAlchemy', 'Tailwind CSS', 'Chart.js', 'ReportLab'],
            links: [],
            images: [
                { src: P + 'lima/dashboard.webp', alt: 'LIMA Maintenance technician dashboard', caption: 'Technician dashboard: reports, fleet status, urgent items' },
                { src: P + 'lima/reports.webp', alt: 'LIMA Maintenance reports list', caption: 'Breakdown reports with priority and status' },
                { src: P + 'lima/equipment.webp', alt: 'LIMA Maintenance equipment inventory', caption: 'IT equipment inventory' },
                { src: P + 'lima/statistics.webp', alt: 'LIMA Maintenance statistics page', caption: 'Analytics with PDF / CSV export' }
            ]
        },
        {
            id: 'madaalert',
            featured: true,
            title: 'MadaAlert',
            subtitle: 'Urban incident reporting platform',
            category: 'Web + mobile · Hackathon, Antananarivo',
            summary: 'Citizens report potholes, power cuts, floods and accidents on an interactive map; authorities handle them in real time.',
            description: [
                'Web and mobile application built during a hackathon in Antananarivo. Citizens report urban incidents (potholes, JIRAMA outages, floods, accidents) and authorities manage them in real time.',
                'Multi-role architecture: citizens report anonymously through an interactive map, authorities handle the incidents of their category (status, importance level 1-5), and an administrator supervises the platform and registers authorities through QR codes. Notifications are pushed live via SSE.'
            ],
            highlights: [
                'REST API with JWT authentication and roles (Civilian / Authority / Admin)',
                'Interactive Leaflet map with geolocation and dynamic markers',
                'Real-time notifications with Server-Sent Events',
                'QR code generation to authenticate authorities',
                'Admin dashboard with statistics and PDF export'
            ],
            stack: {
                'Backend': ['FastAPI', 'Firebase', 'PyJWT', 'qrcode'],
                'Web (Admin & Authority)': ['HTML5 / CSS3', 'Tailwind CSS', 'JavaScript', 'Leaflet.js + OpenStreetMap', 'html2pdf.js', 'QRCode.js'],
                'Mobile (Civilian)': ['Flutter (Dart)'],
                'Real time & tools': ['Server-Sent Events', 'VS Code', 'Git / GitHub', 'Postman']
            },
            tags: ['FastAPI', 'Firebase', 'Flutter', 'Leaflet', 'Tailwind CSS'],
            links: [],
            images: [
                { src: P + 'madaalert/dashboard.webp', alt: 'MadaAlert admin dashboard with incident map', caption: 'Admin dashboard with incident map and latest reports' }
            ]
        },
        {
            id: 'dzao',
            featured: false,
            title: 'Dzao Visual',
            subtitle: 'Portfolio website for a graphic designer',
            category: 'Client project · Portfolio website',
            summary: 'A bold, animated portfolio presenting a graphic designer\'s services, tools and visual work.',
            description: [
                'Portfolio website designed and built for a client, a graphic designer and visual-communication specialist. It presents her services (branding, e-mailing, web design, video), her creative tool ecosystem and a contact form.',
                'Responsive layout with a purple identity matching her work, and a deployment on Vercel.'
            ],
            highlights: [],
            stack: {
                'Frontend': ['HTML5 / CSS3', 'JavaScript'],
                'Deployment': ['Vercel']
            },
            tags: ['HTML5 / CSS3', 'JavaScript', 'Vercel'],
            links: [{ label: 'Live site', url: 'https://dzao-portfolio-261.vercel.app/' }],
            images: [
                { src: P + 'dzao/1.webp', alt: 'Dzao Visual portfolio hero section', caption: 'Hero section' },
                { src: P + 'dzao/2.webp', alt: 'Dzao Visual portfolio services collage', caption: 'Visual communication showcase' },
                { src: P + 'dzao/3.webp', alt: 'Dzao Visual portfolio work collage', caption: 'Marketing & web design work' },
                { src: P + 'dzao/4.webp', alt: 'Dzao Visual portfolio services icons', caption: 'Services' },
                { src: P + 'dzao/5.webp', alt: 'Dzao Visual portfolio tools section', caption: 'Creative & digital ecosystem' },
                { src: P + 'dzao/6.webp', alt: 'Dzao Visual portfolio contact section', caption: 'Contact section' }
            ]
        }
    ];

    /* ---------- helpers ---------- */
    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function icon(name, className) {
        const s = el('span', 'material-symbols-outlined notranslate' + (className ? ' ' + className : ''), name);
        s.setAttribute('translate', 'no');
        s.setAttribute('aria-hidden', 'true');
        return s;
    }

    /* Construit un <li> de stack avec logo Devicon si connu */
    function buildStackItem(name) {
        const li = el('li', 'pj-stack-item');
        const iconClass = deviconFor(name);
        if (iconClass) {
            const i = document.createElement('i');
            i.className = iconClass;
            i.setAttribute('aria-hidden', 'true');
            li.appendChild(i);
        }
        li.appendChild(el('span', null, name));
        return li;
    }

    /* ---------- cards ---------- */
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    function buildCard(project) {
        const card = el('article', 'pj-card' + (project.featured ? '' : ' pj-extra'));
        card.dataset.id = project.id;
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', 'View details of ' + project.title);

        const media = el('div', 'pj-card-media');
        const cover = el('img');
        cover.src = project.images[0].src;
        cover.alt = project.images[0].alt;
        cover.loading = 'lazy';
        media.appendChild(cover);
        if (project.images.length > 1) {
            media.appendChild(el('span', 'pj-card-count', project.images.length + ' screens'));
        }

        const body = el('div', 'pj-card-body');
        body.appendChild(el('p', 'pj-card-cat', project.category));
        body.appendChild(el('h3', 'pj-card-title', project.title));
        body.appendChild(el('p', 'pj-card-text', project.summary));

        /* --- Stack visuelle avec logos --- */
        const stack = el('ul', 'pj-stack');
        project.tags.slice(0, 5).forEach((t) => {
            stack.appendChild(buildStackItem(t));
        });
        if (project.tags.length > 5) {
            stack.appendChild(el('li', 'pj-stack-more', '+' + (project.tags.length - 5)));
        }
        body.appendChild(stack);

        const more = el('span', 'pj-card-more notranslate', 'View details ');
        more.setAttribute('translate', 'no');
        more.appendChild(icon('call_made'));
        body.appendChild(more);

        card.append(media, body);

        const open = () => openModal(project, card);
        card.addEventListener('click', open);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
        });
        return card;
    }

    PROJECTS.forEach((p) => grid.appendChild(buildCard(p)));

    /* ---------- VIEW ALL / SHOW LESS ---------- */
    const viewAllBtn = document.getElementById('viewAllBtn');
    if (viewAllBtn) {
        const label = viewAllBtn.querySelector('.star');
        const hasExtra = PROJECTS.some((p) => !p.featured);
        if (!hasExtra) {
            viewAllBtn.style.display = 'none';
        } else {
            let expanded = false;
            viewAllBtn.addEventListener('click', (e) => {
                e.preventDefault();
                expanded = !expanded;
                grid.classList.toggle('show-all', expanded);
                label.textContent = expanded ? ' SHOW LESS ' : ' VIEW ALL PROJECT ';
                viewAllBtn.setAttribute('aria-expanded', String(expanded));
            });
            viewAllBtn.setAttribute('aria-expanded', 'false');
        }
    }

    /* ---------- modal ---------- */
    const modal = el('div', 'pj-modal');
    modal.id = 'pjModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'pjTitle');

    const dialog = el('div', 'pj-dialog');
    const closeBtn = el('button', 'pj-close');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.appendChild(icon('close'));

    const gallery = el('div', 'pj-gallery');
    const stage = el('div', 'pj-stage');
    const mainImg = el('img', 'pj-main');
    const prevBtn = el('button', 'pj-nav pj-prev');
    prevBtn.type = 'button';
    prevBtn.setAttribute('aria-label', 'Previous image');
    prevBtn.appendChild(icon('chevron_left'));
    const nextBtn = el('button', 'pj-nav pj-next');
    nextBtn.type = 'button';
    nextBtn.setAttribute('aria-label', 'Next image');
    nextBtn.appendChild(icon('chevron_right'));
    stage.append(mainImg, prevBtn, nextBtn);
    const caption = el('p', 'pj-caption');
    const thumbs = el('div', 'pj-thumbs');
    gallery.append(stage, caption, thumbs);

    const info = el('div', 'pj-info');
    dialog.append(closeBtn, gallery, info);
    modal.appendChild(dialog);
    document.body.appendChild(modal);

    let current = null;
    let index = 0;
    let lastFocus = null;

    function showImage(i) {
        const imgs = current.images;
        index = (i + imgs.length) % imgs.length;
        const img = imgs[index];
        mainImg.src = img.src;
        mainImg.alt = img.alt;
        stage.classList.toggle('is-portrait', !!img.portrait);
        caption.textContent = img.caption || '';
        thumbs.querySelectorAll('button').forEach((b, k) => {
            b.classList.toggle('active', k === index);
            b.setAttribute('aria-current', k === index ? 'true' : 'false');
        });
        const multi = imgs.length > 1;
        prevBtn.style.display = nextBtn.style.display = multi ? '' : 'none';
        thumbs.style.display = multi ? '' : 'none';
    }

    function section(titleText) {
        const wrap = el('div', 'pj-section');
        wrap.appendChild(el('h4', null, titleText));
        return wrap;
    }

    function fillInfo(project) {
        info.replaceChildren();
        info.scrollTop = 0;
        info.appendChild(el('p', 'pj-info-cat', project.category));
        const h = el('h2', null, project.title);
        h.id = 'pjTitle';
        info.appendChild(h);
        info.appendChild(el('p', 'pj-info-sub', project.subtitle));
        project.description.forEach((t) => info.appendChild(el('p', 'pj-info-text', t)));

        if (project.highlights.length) {
            const s = section('Key technical points');
            const ul = el('ul', 'pj-list');
            project.highlights.forEach((t) => ul.appendChild(el('li', null, t)));
            s.appendChild(ul);
            info.appendChild(s);
        }

        const groups = Object.keys(project.stack);
        if (groups.length) {
            const s = section('Tech stack');
            groups.forEach((g) => {
                s.appendChild(el('p', 'pj-stack-title', g));
                const ul = el('ul', 'pj-stack pj-stack--modal');
                project.stack[g].forEach((t) => {
                    ul.appendChild(buildStackItem(t));
                });
                s.appendChild(ul);
            });
            info.appendChild(s);
        }

        if (project.links.length) {
            const row = el('div', 'pj-links');
            project.links.forEach((l) => {
                const a = el('a', 'pj-link notranslate', l.label + ' ');
                a.href = l.url;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                a.setAttribute('translate', 'no');
                a.appendChild(icon('call_made'));
                row.appendChild(a);
            });
            info.appendChild(row);
        }
    }

    function openModal(project, trigger) {
        current = project;
        lastFocus = trigger || document.activeElement;
        thumbs.replaceChildren();
        project.images.forEach((img, i) => {
            const b = el('button');
            b.type = 'button';
            b.setAttribute('aria-label', 'Show image ' + (i + 1));
            const t = el('img');
            t.src = img.src;
            t.alt = '';
            t.loading = 'lazy';
            b.appendChild(t);
            b.addEventListener('click', () => showImage(i));
            thumbs.appendChild(b);
        });
        fillInfo(project);
        showImage(0);
        modal.classList.add('open');
        document.body.classList.add('menu-open');
        closeBtn.focus();
    }

    function closeModal() {
        if (!modal.classList.contains('open')) return;
        modal.classList.remove('open');
        document.body.classList.remove('menu-open');
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    closeBtn.addEventListener('click', closeModal);
    prevBtn.addEventListener('click', () => showImage(index - 1));
    nextBtn.addEventListener('click', () => showImage(index + 1));
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('open')) return;
        if (e.key === 'Escape') closeModal();
        else if (e.key === 'ArrowLeft') showImage(index - 1);
        else if (e.key === 'ArrowRight') showImage(index + 1);
        else if (e.key === 'Tab') {
            const f = dialog.querySelectorAll('button, a[href]');
            const visible = Array.from(f).filter((n) => n.offsetParent !== null);
            if (!visible.length) return;
            const first = visible[0];
            const last = visible[visible.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });
})();