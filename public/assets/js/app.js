(function () {
    'use strict';

    var root = document.documentElement;
    var body = document.body;
    var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    var reducedMotion = motionQuery.matches;

    var PROJECT_DETAILS = {
  "ai-mock": {
    "key": "ai-mock",
    "title": "AI Mock Interview",
    "categories": [
      "ai",
      "fullstack"
    ],
    "badge": "AI + Full Stack",
    "badge_class": "cat-ai",
    "image": "milestones/ai-mock-showcase.jpg",
    "image_fit": "contain",
    "image_ratio": "3 / 2",
    "tagline": "Practice Smarter. Build a Better Tomorrow.",
    "alt": "AI Mock Interview platform showcase — AI-powered mock interviews with feedback and performance tracking",
    "short": "Individually built AI-powered mock interview platform for AI & ML students that generates syllabus-based 4-option MCQs with automatic LLM failover, scores instantly, and tracks interview history and performance with PDF reports.",
    "tech": [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Groq / Gemini API"
    ],
    "features": [
      "Student & Interviewer login (JWT role-based portals)",
      "Syllabus-based MCQs for B.Sc. AI&ML & M.Sc. AI classes",
      "History & performance tracking with PDF reports"
    ],
    "contribution": "Individually designed and built the React frontend, Express REST API, MongoDB schemas, JWT multi-role authentication, Groq/Gemini AI integration, scoring logic, and PDF reporting.",
    "repo": "https://github.com/shriharishmuthusivam/AI_Mock_Interview",
    "stack_details": [
      [
        "Frontend",
        "React (Create React App), role-specific portals for Student, Interviewer & Admin, MCQ interview interface, score rings, interview history and PDF download UI"
      ],
      [
        "Backend",
        "Node.js, Express REST API, JWT authentication & role-based access, XLSX student import, PDF report generation, SMTP email delivery"
      ],
      [
        "Database",
        "MongoDB with Mongoose models for interviews, interviewers, live sessions, question sets, students, and syllabi"
      ],
      [
        "AI & Live Rooms",
        "Groq and Gemini API integration with automatic failover for syllabus-based MCQ generation and instant scoring, plus Jitsi live video rooms"
      ]
    ],
    "full_features": [
      "Student & Interviewer login with JWT authentication (interviewer accounts admin-created, plus Admin management)",
      "Syllabus-based 4-option MCQs tailored to AI/ML classes (2nd/3rd B.Sc AI&ML and 1st/2nd M.Sc AI)",
      "Instant automated scoring on interview completion with interview history and performance tracking",
      "Detailed PDF performance reports with in-app download and direct SMTP email delivery",
      "Groq + Gemini API integration with automatic provider failover for uninterrupted question generation",
      "Interviewer dashboard with performance overview and bulk student onboarding via Excel (XLSX) import",
      "Live one-on-one video interview sessions via Jitsi with interviewer-led scoring"
    ]
  },
  "pincode": {
    "key": "pincode",
    "title": "Pincode Finder",
    "categories": [
      "web",
      "fullstack"
    ],
    "badge": "Full Stack Web",
    "badge_class": "cat-web",
    "image": "proj-pincode.jpg",
    "alt": "Pincode Finder search interface project preview",
    "short": "Responsive pincode explorer for Bengaluru with bidirectional search, debounced autocomplete, and a live REST API backend.",
    "tech": [
      "React",
      "Node.js",
      "Express",
      "REST API"
    ],
    "features": [
      "Bidirectional lookup: search areas by pincode or pincodes by area name",
      "Live autocomplete suggestions with input validation and friendly error states",
      "Real-time API health indicator and responsive mobile-first UI"
    ],
    "contribution": "Built the Express REST API endpoints for pincode and area queries and the React user interface with live autocomplete and validation.",
    "repo": "https://github.com/shriharishmuthusivam/Bangalore-Pincode-Explorer",
    "stack_details": [
      [
        "Frontend",
        "React-based responsive UI with search inputs, autocomplete list, and status feedback"
      ],
      [
        "Backend",
        "Node.js and Express server exposing REST API endpoints for pincode/area lookups"
      ],
      [
        "Data Access",
        "Structured pincode\u2013area dataset queried and filtered through backend endpoints"
      ],
      [
        "Tooling",
        "RESTful JSON API design, client-side fetch integration, Git & GitHub version control"
      ]
    ],
    "full_features": [
      "Search pincode from area name and area details from pincode in one interface",
      "Live autocomplete suggestions as the user types to speed up discovery",
      "Input validation and clear error handling for invalid or missing results",
      "Real-time API health status indicator in the UI",
      "Clean, responsive layout that works across desktop and mobile screens"
    ]
  },
  "symposium": {
    "key": "symposium",
    "title": "Symposium Website",
    "categories": [
      "web",
      "fullstack"
    ],
    "badge": "Web Application",
    "badge_class": "cat-fullstack",
    "image": "proj-symposium.jpg",
    "alt": "College symposium management website project preview",
    "short": "Full-stack college symposium management system handling secure team registrations, event coordination, gallery, and admin analytics.",
    "tech": [
      "Python",
      "Flask",
      "SQLite",
      "Jinja2",
      "Bootstrap"
    ],
    "features": [
      "Secure user authentication with hashed passwords, sessions & password recovery",
      "Team event registration with automatic team ID generation",
      "Admin dashboard with live registration monitoring, CSV export & gallery management"
    ],
    "contribution": "Built the Flask backend, SQLite data models, authentication flows, registration logic, and admin dashboard templates.",
    "repo": "https://github.com/shriharishmuthusivam/SymposiumHub",
    "stack_details": [
      [
        "Backend",
        "Python, Flask web framework with Jinja2 server-rendered templates and session management"
      ],
      [
        "Database",
        "SQLite relational storage for users, team registrations, events, and gallery items"
      ],
      [
        "Security",
        "Werkzeug password hashing, server-side sessions, temporary password recovery flow"
      ],
      [
        "Frontend",
        "HTML, CSS, Bootstrap components, and JavaScript interactions"
      ]
    ],
    "full_features": [
      "User sign-up and login with hashed password storage and secure sessions",
      "Temporary password generation for account recovery",
      "Team event registration workflow with automatic unique team ID generation",
      "Admin dashboard for monitoring registrations and participant records in real time",
      "CSV export of registration data for offline event coordination",
      "Event gallery management integrated with the public-facing site"
    ]
  }
};

    var SECTION_IDS = [
        'home', 'about', 'experience', 'projects',
        'skills', 'education', 'milestones', 'contact'
    ];
    var SECTION_PATHS = {
        home: '/',
        about: '/about',
        experience: '/experience',
        projects: '/projects',
        skills: '/skills',
        education: '/education',
        milestones: '/milestones',
        contact: '/contact'
    };
    var SECTION_ALIASES = { achievements: 'milestones' };

    function normalizePath(pathname) {
        var p = (pathname || '/').toLowerCase();
        if (!p) p = '/';
        if (p.length > 1 && p.charAt(p.length - 1) === '/') p = p.slice(0, -1);
        return p;
    }

    function sectionFromPath(pathname) {
        var p = normalizePath(pathname);
        if (p === '/' || p === '/index.html') return 'home';
        var id = p.charAt(0) === '/' ? p.slice(1) : p;
        if (SECTION_ALIASES[id]) id = SECTION_ALIASES[id];
        return SECTION_IDS.indexOf(id) !== -1 ? id : null;
    }

    function sectionFromHash(hash) {
        if (!hash || hash === '#') return null;
        var id = String(hash).replace(/^#/, '');
        if (!id || id === 'main-content') return null;
        if (SECTION_ALIASES[id]) id = SECTION_ALIASES[id];
        return SECTION_IDS.indexOf(id) !== -1 ? id : null;
    }

    function getSectionFromLocation() {
        var byPath = sectionFromPath(window.location.pathname);
        if (byPath && byPath !== 'home') return byPath;
        var byHash = sectionFromHash(window.location.hash);
        if (byHash) return byHash;
        return byPath || 'home';
    }

    function pathForSection(id) {
        return SECTION_PATHS[id] || '/';
    }

    function onMotionChange(matches) {
        reducedMotion = matches;
        if (reducedMotion) {
            document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(function (el) {
                el.classList.add('is-visible');
            });
        }
    }

    if (typeof motionQuery.addEventListener === 'function') {
        motionQuery.addEventListener('change', function (e) { onMotionChange(e.matches); });
    } else if (typeof motionQuery.addListener === 'function') {
        motionQuery.addListener(function (e) { onMotionChange(e.matches); });
    }

    /* ------------------------------------------------------------------
       1. Theme toggle (dark default, persisted under "theme")
       ------------------------------------------------------------------ */
    function initTheme() {
        var toggle = document.getElementById('theme-toggle');
        var metaTheme = document.querySelector('meta[name="theme-color"]');

        function apply(theme, persist) {
            var next = theme === 'light' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            if (metaTheme) {
                metaTheme.setAttribute('content', next === 'dark' ? '#050812' : '#f6f8fc');
            }
            if (toggle) {
                toggle.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
                var label = next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
                toggle.setAttribute('aria-label', label);
                toggle.setAttribute('title', label);
            }
            if (persist) {
                try { localStorage.setItem('theme', next); } catch (err) { /* storage unavailable */ }
            }
        }

        apply(root.getAttribute('data-theme'), false);

        if (toggle) {
            toggle.addEventListener('click', function () {
                var current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
                apply(current === 'dark' ? 'light' : 'dark', true);
            });
        }

        window.addEventListener('storage', function (e) {
            if (e.key === 'theme' && (e.newValue === 'light' || e.newValue === 'dark')) {
                apply(e.newValue, false);
            }
        });
    }

    /* ------------------------------------------------------------------
       2. Hero role typewriter
       ------------------------------------------------------------------ */
    function initTypewriter() {
        var el = document.getElementById('typed-role');
        if (!el) return;

        var roles = [
            'an AI Developer',
            'a Full Stack Developer',
            'a Machine Learning Enthusiast',
            'a Software Developer'
        ];
        var roleIndex = 0;
        var charIndex = roles[0].length;
        var deleting = true;
        var timer = null;
        var started = false;

        function clearTimer() {
            if (timer !== null) {
                clearTimeout(timer);
                timer = null;
            }
        }

        function schedule(fn, delay) {
            clearTimer();
            timer = setTimeout(fn, delay);
        }

        function tick() {
            if (reducedMotion || document.hidden) {
                clearTimer();
                if (reducedMotion) {
                    el.textContent = roles[0];
                }
                return;
            }

            var full = roles[roleIndex];
            charIndex += deleting ? -1 : 1;
            el.textContent = full.slice(0, Math.max(0, charIndex));

            var delay = deleting ? 38 : 72;
            if (!deleting && charIndex === full.length) {
                deleting = true;
                delay = 1900;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = 320;
            }
            schedule(tick, delay);
        }

        function start() {
            clearTimer();
            if (reducedMotion) {
                el.textContent = roles[0];
                return;
            }
            schedule(tick, deleting ? 1800 : 300);
        }

        document.addEventListener('visibilitychange', function () {
            if (!document.hidden) start();
        });

        if (typeof motionQuery.addEventListener === 'function') {
            motionQuery.addEventListener('change', function () { start(); });
        }

        start();
        started = true;
        return started;
    }

    /* ------------------------------------------------------------------
       3. Mobile navigation
       ------------------------------------------------------------------ */
    function initNavigation() {
        var toggle = document.getElementById('nav-toggle');
        var menu = document.getElementById('nav-menu');
        var backdrop = document.getElementById('nav-backdrop');
        var links = menu ? Array.prototype.slice.call(menu.querySelectorAll('a.nav-link')) : [];

        function isOpen() {
            return body.classList.contains('nav-open');
        }

        function openNav() {
            body.classList.add('nav-open', 'nav-locked');
            if (toggle) {
                toggle.setAttribute('aria-expanded', 'true');
                toggle.setAttribute('aria-label', 'Close navigation menu');
            }
            if (backdrop) backdrop.hidden = false;
            if (links.length) {
                links[0].focus({ preventScroll: true });
            }
        }

        function closeNav(restoreFocus) {
            if (!isOpen()) return;
            body.classList.remove('nav-open', 'nav-locked');
            if (toggle) {
                toggle.setAttribute('aria-expanded', 'false');
                toggle.setAttribute('aria-label', 'Open navigation menu');
            }
            if (backdrop) backdrop.hidden = true;
            if (restoreFocus && toggle) {
                toggle.focus({ preventScroll: true });
            }
        }

        if (toggle) {
            toggle.addEventListener('click', function () {
                if (isOpen()) closeNav(false);
                else openNav();
            });
        }

        links.forEach(function (link) {
            link.addEventListener('click', function () {
                closeNav(false);
            });
        });

        var mobileResume = menu ? menu.querySelector('.nav-mobile-cta a') : null;
        if (mobileResume) {
            mobileResume.addEventListener('click', function () { closeNav(false); });
        }

        if (backdrop) {
            backdrop.addEventListener('click', function () { closeNav(true); });
        }

        document.addEventListener('click', function (e) {
            if (!isOpen()) return;
            if (menu && menu.contains(e.target)) return;
            if (toggle && toggle.contains(e.target)) return;
            closeNav(false);
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && isOpen()) {
                closeNav(true);
            }
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth >= 1024 && isOpen()) {
                closeNav(false);
            }
        });

        return { close: closeNav, isOpen: isOpen };
    }

    /* ------------------------------------------------------------------
       4. Unified rAF-throttled scroll handler
       ------------------------------------------------------------------ */
    function initScrollEffects() {
        var header = document.getElementById('site-header');
        var progressBar = document.getElementById('scroll-progress-bar');
        var backToTop = document.getElementById('back-to-top');
        var timelineFill = document.getElementById('timeline-fill');
        var timeline = document.getElementById('exp-timeline');
        var navLinks = Array.prototype.slice.call(document.querySelectorAll('#nav-menu a.nav-link'));
        var currentActive = null;
        var ticking = false;

        function update() {
            ticking = false;
            var y = window.scrollY || window.pageYOffset || 0;
            var docEl = root;
            var maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);

            if (header) {
                header.classList.toggle('is-scrolled', y > 24);
            }

            if (progressBar) {
                progressBar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, y / maxScroll)).toFixed(4) + ')';
            }

            if (backToTop) {
                backToTop.classList.toggle('visible', y > 520);
            }

            if (timelineFill && timeline) {
                var rect = timeline.getBoundingClientRect();
                if (reducedMotion) {
                    timelineFill.style.transform = 'scaleY(1)';
                } else {
                    var p = (window.innerHeight * 0.78 - rect.top) / (rect.height * 0.9);
                    p = Math.max(0, Math.min(1, p));
                    timelineFill.style.transform = 'scaleY(' + p.toFixed(3) + ')';
                }
            }

            var activeId = SECTION_IDS[0];
            if (y + window.innerHeight >= docEl.scrollHeight - 4) {
                activeId = 'contact';
            } else {
                for (var i = 0; i < SECTION_IDS.length; i++) {
                    var sec = document.getElementById(SECTION_IDS[i]);
                    if (sec && sec.getBoundingClientRect().top <= 140) {
                        activeId = SECTION_IDS[i];
                    }
                }
            }

            if (activeId !== currentActive) {
                currentActive = activeId;
                navLinks.forEach(function (link) {
                    var linkSection = sectionFromPath(new URL(link.getAttribute('href'), window.location.origin).pathname)
                        || sectionFromHash(link.getAttribute('href'));
                    var match = linkSection === activeId;
                    link.classList.toggle('active', match);
                    if (match) link.setAttribute('aria-current', 'page');
                    else link.removeAttribute('aria-current');
                });
            }
        }

        function requestUpdate() {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(update);
            }
        }

        window.addEventListener('scroll', requestUpdate, { passive: true });
        window.addEventListener('resize', requestUpdate, { passive: true });
        window.addEventListener('popstate', requestUpdate);

        if (backToTop) {
            backToTop.addEventListener('click', function () {
                window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
                try { window.history.pushState({ section: 'home' }, '', pathForSection('home')); } catch (e) { /* ignore */ }
                requestUpdate();
            });
        }

        update();
        return { update: requestUpdate };
    }

    /* ------------------------------------------------------------------
       5. Scroll reveal with IntersectionObserver
       ------------------------------------------------------------------ */
    function initReveal() {
        var items = Array.prototype.slice.call(
            document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
        );

        document.querySelectorAll('[data-stagger]').forEach(function (group) {
            var groupItems = group.querySelectorAll('.reveal, .reveal-left, .reveal-right');
            Array.prototype.forEach.call(groupItems, function (el, idx) {
                el.style.setProperty('--reveal-delay', Math.min(idx * 80, 320) + 'ms');
            });
        });

        if (reducedMotion || !('IntersectionObserver' in window)) {
            items.forEach(function (el) { el.classList.add('is-visible'); });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

        items.forEach(function (el) {
            if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
                el.classList.add('is-visible');
            } else {
                observer.observe(el);
            }
        });
    }

    /* ------------------------------------------------------------------
       6. Project filtering with FLIP animation
       ------------------------------------------------------------------ */
    function initProjectFilters(onUpdate) {
        var buttons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn[data-filter]'));
        var cards = Array.prototype.slice.call(document.querySelectorAll('.project-card'));
        var status = document.getElementById('filter-status');

        if (!buttons.length || !cards.length) return;

        buttons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var filter = btn.getAttribute('data-filter');

                buttons.forEach(function (b) {
                    var active = b === btn;
                    b.classList.toggle('active', active);
                    b.setAttribute('aria-pressed', active ? 'true' : 'false');
                });

                var firstRects = new Map();
                cards.forEach(function (card) {
                    if (!card.classList.contains('is-filtered-out')) {
                        firstRects.set(card, card.getBoundingClientRect());
                    }
                });

                var shown = [];
                cards.forEach(function (card) {
                    var cats = (card.getAttribute('data-categories') || '').split(/\s+/);
                    var match = filter === 'all' || cats.indexOf(filter) !== -1;
                    card.classList.toggle('is-filtered-out', !match);
                    if (match) shown.push(card);
                });

                if (!reducedMotion && typeof Element.prototype.animate === 'function') {
                    cards.forEach(function (card) {
                        if (card.classList.contains('is-filtered-out')) return;
                        var first = firstRects.get(card);
                        if (first) {
                            var last = card.getBoundingClientRect();
                            var dx = first.left - last.left;
                            var dy = first.top - last.top;
                            if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
                                card.animate(
                                    [
                                        { transform: 'translate(' + dx + 'px, ' + dy + 'px)' },
                                        { transform: 'translate(0, 0)' }
                                    ],
                                    { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
                                );
                            }
                        } else {
                            card.animate(
                                [
                                    { opacity: 0, transform: 'scale(0.96)' },
                                    { opacity: 1, transform: 'scale(1)' }
                                ],
                                { duration: 280, easing: 'ease-out' }
                            );
                        }
                    });
                }

                if (status) {
                    var label = btn.childNodes[0] ? btn.childNodes[0].textContent.trim() : filter;
                    status.textContent = filter === 'all'
                        ? 'Showing all ' + shown.length + ' projects'
                        : 'Showing ' + shown.length + (shown.length === 1 ? ' project for ' : ' projects for ') + label;
                }

                if (typeof onUpdate === 'function') onUpdate();
            });
        });
    }

    /* ------------------------------------------------------------------
       7. Accessible project details modal
       ------------------------------------------------------------------ */
    var dialogLock = { activeClose: null };

    function lockPageScroll() {
        var scrollbarWidth = window.innerWidth - root.clientWidth;
        body.classList.add('modal-open');
        if (scrollbarWidth > 0) {
            body.style.paddingRight = scrollbarWidth + 'px';
        }
    }

    function unlockPageScroll() {
        body.classList.remove('modal-open');
        body.style.paddingRight = '';
    }

    function setBackgroundInert(value) {
        var regions = document.querySelectorAll('header, main, footer, #back-to-top, .social-rail');
        Array.prototype.forEach.call(regions, function (el) {
            if (value) {
                el.setAttribute('inert', '');
            } else {
                el.removeAttribute('inert');
            }
        });
    }

    function closeActiveDialogBeforeOpen() {
        if (dialogLock.activeClose) {
            var activeCloseFn = dialogLock.activeClose;
            dialogLock.activeClose = null;
            activeCloseFn();
        }
    }

    function getDialogFocusables(dialog) {
        return Array.prototype.slice.call(
            dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
        ).filter(function (el) { return !el.hidden && el.getClientRects().length > 0; });
    }

    function trapTabFocus(e, dialog) {
        var focusables = getDialogFocusables(dialog);
        if (!focusables.length) {
            e.preventDefault();
            return;
        }
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        var active = document.activeElement;

        if (e.shiftKey) {
            if (active === first || !dialog.contains(active)) {
                e.preventDefault();
                last.focus();
            }
        } else if (active === last || !dialog.contains(active)) {
            e.preventDefault();
            first.focus();
        }
    }

    function initModal() {
        var modal = document.getElementById('project-modal');
        var dialog = modal ? modal.querySelector('.modal-dialog') : null;
        var closeBtn = document.getElementById('modal-close');
        var titleEl = document.getElementById('modal-title');
        var taglineEl = document.getElementById('modal-tagline');
        var kickerEl = document.getElementById('modal-kicker');
        var imgEl = document.getElementById('modal-image');
        var mediaWrap = imgEl ? imgEl.parentNode : null;
        var tagsEl = document.getElementById('modal-tags');
        var overviewEl = document.getElementById('modal-overview');
        var stackEl = document.getElementById('modal-stack');
        var featuresEl = document.getElementById('modal-features');
        var contribEl = document.getElementById('modal-contribution');
        var actionsEl = document.getElementById('modal-actions');
        var scrollRegion = document.getElementById('modal-scroll-region');

        if (!modal || !dialog) return;

        var isOpen = false;
        var lastFocused = null;

        var CHECK_SVG = '<svg class="icon" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor"><path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/></svg>';

        function getFocusable() {
            return Array.prototype.slice.call(
                dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
            ).filter(function (el) { return el.offsetParent !== null; });
        }

        function open(key, trigger) {
            var data = PROJECT_DETAILS[key];
            if (!data) return;

            closeActiveDialogBeforeOpen();
            lastFocused = trigger || document.activeElement;
            if (kickerEl) kickerEl.textContent = data.badge + ' Project';
            if (titleEl) titleEl.textContent = data.title;
            if (taglineEl) {
                if (data.tagline) {
                    taglineEl.textContent = data.tagline;
                    taglineEl.hidden = false;
                } else {
                    taglineEl.textContent = '';
                    taglineEl.hidden = true;
                }
            }
            if (imgEl) {
                imgEl.src = 'assets/images/' + data.image;
                imgEl.alt = data.alt;
                imgEl.style.objectFit = data.image_fit || '';
            }
            if (mediaWrap) {
                mediaWrap.style.aspectRatio = data.image_ratio || '';
            }
            if (overviewEl) overviewEl.textContent = data.short;

            if (tagsEl) {
                tagsEl.textContent = '';
                data.tech.forEach(function (t) {
                    var span = document.createElement('span');
                    span.className = 'badge-tech';
                    span.textContent = t;
                    tagsEl.appendChild(span);
                });
            }

            if (stackEl) {
                stackEl.textContent = '';
                data.stack_details.forEach(function (pair) {
                    var row = document.createElement('div');
                    var dt = document.createElement('dt');
                    var dd = document.createElement('dd');
                    dt.textContent = pair[0];
                    dd.textContent = pair[1];
                    row.appendChild(dt);
                    row.appendChild(dd);
                    stackEl.appendChild(row);
                });
            }

            if (featuresEl) {
                featuresEl.textContent = '';
                data.full_features.forEach(function (f) {
                    var li = document.createElement('li');
                    li.innerHTML = CHECK_SVG;
                    var span = document.createElement('span');
                    span.textContent = f;
                    li.appendChild(span);
                    featuresEl.appendChild(li);
                });
            }

            if (contribEl) contribEl.textContent = data.contribution;

            if (actionsEl) {
                actionsEl.textContent = '';

                var gh = document.createElement('a');
                gh.href = data.repo;
                gh.target = '_blank';
                gh.rel = 'noopener noreferrer';
                gh.className = 'btn btn-primary';
                gh.textContent = 'View Code on GitHub';

                var closeSecondary = document.createElement('button');
                closeSecondary.type = 'button';
                closeSecondary.className = 'btn btn-secondary js-modal-close-btn';
                closeSecondary.textContent = 'Close';
                closeSecondary.addEventListener('click', close);

                actionsEl.appendChild(gh);
                actionsEl.appendChild(closeSecondary);
            }

            modal.hidden = false;
            isOpen = true;
            dialogLock.activeClose = close;
            setBackgroundInert(true);
            lockPageScroll();

            if (scrollRegion) scrollRegion.scrollTop = 0;
            if (closeBtn) closeBtn.focus({ preventScroll: true });
        }

        function close() {
            if (!isOpen) return;
            isOpen = false;
            modal.hidden = true;
            unlockPageScroll();
            setBackgroundInert(false);
            if (dialogLock.activeClose === close) dialogLock.activeClose = null;
            if (lastFocused && typeof lastFocused.focus === 'function' && document.contains(lastFocused)) {
                lastFocused.focus({ preventScroll: true });
            }
            lastFocused = null;
        }

        document.querySelectorAll('.js-project-details').forEach(function (btn) {
            btn.addEventListener('click', function () {
                open(btn.getAttribute('data-project'), btn);
            });
        });

        if (closeBtn) closeBtn.addEventListener('click', close);

        modal.addEventListener('click', function (e) {
            if (e.target === modal) close();
        });

        document.addEventListener('keydown', function (e) {
            if (!isOpen) return;

            if (e.key === 'Escape') {
                e.preventDefault();
                close();
                return;
            }

            if (e.key === 'Tab') {
                var focusables = getFocusable();
                if (!focusables.length) {
                    e.preventDefault();
                    return;
                }
                var first = focusables[0];
                var last = focusables[focusables.length - 1];
                var active = document.activeElement;

                if (e.shiftKey) {
                    if (active === first || !dialog.contains(active)) {
                        e.preventDefault();
                        last.focus();
                    }
                } else if (active === last || !dialog.contains(active)) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });
    }

    /* ------------------------------------------------------------------
       7b. Shared photo & certificate lightbox
       ------------------------------------------------------------------ */
    function initLightbox() {
        var modal = document.getElementById('gallery-lightbox');
        var dialog = modal ? modal.querySelector('.lightbox-dialog') : null;
        var stageEl = document.getElementById('lb-stage');
        var imgEl = document.getElementById('lb-image');
        var titleEl = document.getElementById('lb-title');
        var captionEl = document.getElementById('lb-caption');
        var counterEl = document.getElementById('lb-counter');
        var prevWrap = document.getElementById('lb-prev-wrap');
        var nextWrap = document.getElementById('lb-next-wrap');
        var prevBtn = document.getElementById('lb-prev');
        var nextBtn = document.getElementById('lb-next');
        var closeBtn = document.getElementById('lb-close');
        var openOriginalEl = document.getElementById('lb-open-original');

        if (!modal || !dialog || !imgEl) return;

        var BASE = 'assets/images/milestones/';
        var GROUP_SLIDES = {
            graduation: [
                {
                    src: BASE + 'graduation-collage.jpg',
                    title: 'B.Sc. Graduation Collage',
                    caption: 'B.Sc. Computer Science graduation collage — 8 March 2026, Bharathidasan University (St. Joseph\'s College, Tiruchirappalli).'
                },
                {
                    src: BASE + 'graduation-photo-1.jpg',
                    title: 'Graduation Ceremony Photo (1 of 2)',
                    caption: 'Graduation ceremony celebration on 8 March 2026 — photograph 1 of 2 from the B.Sc. graduation collection.'
                },
                {
                    src: BASE + 'graduation-photo-2.jpg',
                    title: 'Graduation Ceremony Photo (2 of 2)',
                    caption: 'Graduation ceremony celebration on 8 March 2026 — photograph 2 of 2 from the B.Sc. graduation collection.'
                }
            ],
            ittc: [
                {
                    src: BASE + 'ittc-certificate.jpg',
                    title: 'ITTC Internship Certificate',
                    caption: 'Certificate of completion — AI-Based Mock Interviewer internship at Incubation and Technology Transfer Centre (ITTC), Bharathidasan University, 14 May – 12 June 2026.'
                }
            ],
            secretary: [
                {
                    src: BASE + 'secretary-batch-photo.jpg',
                    title: 'Department Secretary Recognition',
                    caption: 'Department Secretary recognition during the Secretary Batch inauguration with Vice Principal Rev. Dr. S. Arul, Department of Artificial Intelligence, St. Joseph\'s College (Autonomous), 14 July 2026.'
                }
            ],
            vot: [
                {
                    src: BASE + 'vot-ceremony-photo.jpg',
                    title: 'Vote of Thanks — Department Inauguration',
                    caption: 'Delivering the Vote of Thanks at the Department of Artificial Intelligence inauguration ceremony, St. Joseph\'s College (Autonomous), Tiruchirappalli, 14 July 2026.'
                }
            ],
            aion: [
                {
                    src: BASE + 'aion-collage.jpg',
                    title: 'AION 2K26 — VISION X Collage',
                    caption: 'VISION X at AION 2K26 State-Level Technical Symposium collage — 13 February 2026, Department of Artificial Intelligence, St. Joseph\'s College (Autonomous).'
                },
                {
                    src: BASE + 'aion-certificate.jpg',
                    title: 'AION 2K26 — Certificate of Appreciation',
                    caption: 'Certificate of Appreciation — Event In-Charge, VISION X at AION 2K26 State-Level Technical Symposium, 13 February 2026, Department of Artificial Intelligence, St. Joseph\'s College (Autonomous).'
                },
                {
                    src: BASE + 'aion-photo-1.jpg',
                    title: 'AION 2K26 Event Photo (1 of 3)',
                    caption: 'VISION X at AION 2K26 State-Level Technical Symposium — event photo 1 of 3 (13 February 2026).'
                },
                {
                    src: BASE + 'aion-photo-2.jpg',
                    title: 'AION 2K26 Event Photo (2 of 3)',
                    caption: 'VISION X at AION 2K26 State-Level Technical Symposium — event photo 2 of 3 (13 February 2026).'
                },
                {
                    src: BASE + 'aion-photo-3.jpg',
                    title: 'AION 2K26 Event Photo (3 of 3)',
                    caption: 'VISION X at AION 2K26 State-Level Technical Symposium — event photo 3 of 3 (13 February 2026).'
                }
            ],
            certificates: [
                {
                    src: BASE + 'ittc-certificate.jpg',
                    title: 'ITTC Internship Certificate',
                    caption: 'ITTC Internship Certificate — AI-Based Mock Interviewer, 14 May – 12 June 2026, Bharathidasan University.'
                },
                {
                    src: BASE + 'aion-certificate.jpg',
                    title: 'AION 2K26 Certificate of Appreciation',
                    caption: 'AION 2K26 VISION X — Event In-Charge Certificate of Appreciation, 13 February 2026.'
                },
                {
                    src: BASE + 'graduation-collage.jpg',
                    title: 'B.Sc. Graduation Collage',
                    caption: 'B.Sc. Computer Science graduation collage — 8 March 2026, Bharathidasan University.'
                },
                {
                    src: BASE + 'aion-collage.jpg',
                    title: 'AION 2K26 — VISION X Collage',
                    caption: 'AION 2K26 (VISION X) event collage — 13 February 2026, Department of Artificial Intelligence.'
                },
                {
                    src: BASE + 'secretary-batch-photo.jpg',
                    title: 'Secretary Batch Recognition',
                    caption: 'Department Secretary recognition — Secretary Batch inauguration, 14 July 2026.'
                },
                {
                    src: BASE + 'vot-ceremony-photo.jpg',
                    title: 'Vote of Thanks — Inauguration',
                    caption: 'Vote of Thanks at the Department of Artificial Intelligence inauguration, 14 July 2026.'
                }
            ]
        };

        var isOpen = false;
        var slides = [];
        var currentIndex = 0;
        var lastFocused = null;

        function collectDomGroup(groupName) {
            var list = [];
            var seen = {};
            var triggers = document.querySelectorAll('.js-lightbox');
            Array.prototype.forEach.call(triggers, function (btn) {
                if ((btn.getAttribute('data-lb-group') || '') !== groupName) return;
                var src = btn.getAttribute('data-full');
                if (!src || seen[src]) return;
                seen[src] = true;
                var innerImg = btn.querySelector('img');
                var cap = btn.getAttribute('data-caption') || (innerImg ? innerImg.alt : '') || src;
                list.push({ src: src, title: cap.split(' — ')[0] || 'Preview', caption: cap });
            });
            return list;
        }

        function getGroupSlides(groupName) {
            if (Object.prototype.hasOwnProperty.call(GROUP_SLIDES, groupName)) {
                return GROUP_SLIDES[groupName].slice();
            }
            return collectDomGroup(groupName);
        }

        function preloadNeighbors() {
            if (slides.length < 2) return;
            var prevSrc = slides[(currentIndex - 1 + slides.length) % slides.length].src;
            var nextSrc = slides[(currentIndex + 1) % slides.length].src;
            var a = new Image();
            var b = new Image();
            a.src = prevSrc;
            b.src = nextSrc;
        }

        function renderSlide() {
            if (!slides.length) return;
            var s = slides[currentIndex];
            var multiple = slides.length > 1;

            imgEl.src = s.src;
            imgEl.alt = s.caption || s.title;
            if (titleEl) titleEl.textContent = s.title || 'Preview';
            if (captionEl) captionEl.textContent = s.caption || '';
            if (openOriginalEl) {
                openOriginalEl.setAttribute('href', s.src);
                openOriginalEl.setAttribute('aria-label', 'Open original image in a new tab: ' + (s.title || 'image'));
            }

            if (prevWrap) prevWrap.hidden = !multiple;
            if (nextWrap) nextWrap.hidden = !multiple;
            if (prevBtn) prevBtn.disabled = !multiple;
            if (nextBtn) nextBtn.disabled = !multiple;
            if (stageEl) stageEl.classList.toggle('is-single', !multiple);

            if (counterEl) {
                counterEl.textContent = multiple ? ('Image ' + (currentIndex + 1) + ' of ' + slides.length) : '';
                counterEl.hidden = !multiple;
            }

            preloadNeighbors();
        }

        function open(trigger) {
            var groupName = trigger.getAttribute('data-lb-group') || '';
            var targetSrc = trigger.getAttribute('data-full');
            var resolved = getGroupSlides(groupName);
            if (!resolved.length && targetSrc) {
                resolved = [{
                    src: targetSrc,
                    title: trigger.getAttribute('data-caption') || 'Preview',
                    caption: trigger.getAttribute('data-caption') || ''
                }];
            }
            if (!resolved.length) return;

            closeActiveDialogBeforeOpen();
            slides = resolved;
            currentIndex = 0;
            for (var i = 0; i < slides.length; i++) {
                if (slides[i].src === targetSrc) {
                    currentIndex = i;
                    break;
                }
            }

            lastFocused = trigger;
            renderSlide();

            modal.hidden = false;
            isOpen = true;
            dialogLock.activeClose = close;
            setBackgroundInert(true);
            lockPageScroll();
            if (closeBtn) closeBtn.focus({ preventScroll: true });
        }

        function close() {
            if (!isOpen) return;
            isOpen = false;
            modal.hidden = true;
            unlockPageScroll();
            setBackgroundInert(false);
            if (dialogLock.activeClose === close) dialogLock.activeClose = null;
            if (lastFocused && typeof lastFocused.focus === 'function' && document.contains(lastFocused)) {
                lastFocused.focus({ preventScroll: true });
            }
            lastFocused = null;
            slides = [];
        }

        function step(delta) {
            if (!isOpen || slides.length < 2) return;
            currentIndex = (currentIndex + delta + slides.length) % slides.length;
            renderSlide();
        }

        document.querySelectorAll('.js-lightbox').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                open(btn);
            });
        });

        if (closeBtn) closeBtn.addEventListener('click', function () { close(); });
        if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });
        if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });

        modal.addEventListener('click', function (e) {
            if (e.target === modal) close();
        });

        document.addEventListener('keydown', function (e) {
            if (!isOpen) return;

            if (e.key === 'Escape') {
                e.preventDefault();
                close();
                return;
            }
            if (e.key === 'ArrowRight') {
                if (slides.length > 1) {
                    e.preventDefault();
                    step(1);
                }
                return;
            }
            if (e.key === 'ArrowLeft') {
                if (slides.length > 1) {
                    e.preventDefault();
                    step(-1);
                }
                return;
            }
            if (e.key === 'Tab') {
                trapTabFocus(e, dialog);
            }
        });
    }

    function initAchievementDetails() {
        var modal = document.getElementById('detail-modal');
        var dialog = modal ? modal.querySelector('.detail-dialog') : null;
        var closeBtn = document.getElementById('detail-close');
        var closeFooterBtn = document.getElementById('detail-close-footer');
        var kickerEl = document.getElementById('detail-kicker');
        var iconEl = document.getElementById('detail-icon');
        var tagEl = document.getElementById('detail-tag');
        var titleEl = document.getElementById('detail-title');
        var metaEl = document.getElementById('detail-meta');
        var descEl = document.getElementById('detail-desc');
        var mediaWrap = document.getElementById('detail-media');
        var imgEl = document.getElementById('detail-image');
        var linkEl = document.getElementById('detail-link');
        var scrollRegion = document.getElementById('detail-scroll-region');

        if (!modal || !dialog || !titleEl) return;

        var isOpen = false;
        var lastFocused = null;

        function open(btn) {
            var card = btn.closest('.ach-card, .milestone-card');
            if (!card) return;

            var heading = card.querySelector('.milestone-title, h4, h3');
            var tagNode = card.querySelector('.ach-tag');
            var iconNode = card.querySelector('.ach-icon');
            var dateNode = card.querySelector('.date-pill');
            var metaNode = card.querySelector('.ach-meta') || card.querySelector('.milestone-org');
            var descNode = card.querySelector('.ach-desc') || card.querySelector('.milestone-desc');
            var fullBtn = card.querySelector('.evidence-chip.js-lightbox, .milestone-media.js-lightbox');
            var title = heading ? heading.textContent.trim() : 'Achievement';
            var tagText = tagNode ? tagNode.textContent.trim() : '';
            var metaParts = [];

            if (dateNode) metaParts.push(dateNode.textContent.trim());
            if (metaNode) metaParts.push(metaNode.textContent.trim());

            closeActiveDialogBeforeOpen();
            lastFocused = btn;

            if (kickerEl) kickerEl.textContent = tagText ? (tagText + ' Details') : 'Achievement Details';
            if (iconEl) {
                iconEl.innerHTML = iconNode ? iconNode.innerHTML : '';
                iconEl.hidden = !iconNode;
            }
            if (tagEl) {
                tagEl.textContent = tagText;
                tagEl.hidden = !tagText;
            }
            titleEl.textContent = title;
            if (metaEl) metaEl.textContent = metaParts.join(' · ');
            if (descEl) descEl.textContent = descNode ? descNode.textContent.trim() : '';

            if (mediaWrap && imgEl) {
                if (fullBtn && fullBtn.getAttribute('data-full')) {
                    imgEl.src = fullBtn.getAttribute('data-full');
                    imgEl.alt = title;
                    mediaWrap.hidden = false;
                } else {
                    mediaWrap.hidden = true;
                    imgEl.removeAttribute('src');
                }
            }

            if (linkEl) {
                var linkHref = btn.getAttribute('data-ach-link');
                if (linkHref) {
                    linkEl.setAttribute('href', linkHref);
                    linkEl.textContent = btn.getAttribute('data-ach-link-label') || 'View Related Section';
                    linkEl.hidden = false;
                } else {
                    linkEl.hidden = true;
                    linkEl.removeAttribute('href');
                }
            }

            modal.hidden = false;
            isOpen = true;
            dialogLock.activeClose = close;
            setBackgroundInert(true);
            lockPageScroll();
            if (scrollRegion) scrollRegion.scrollTop = 0;
            if (closeBtn) closeBtn.focus({ preventScroll: true });
        }

        function close(restoreFocus) {
            if (!isOpen) return;
            if (restoreFocus === undefined) restoreFocus = true;
            isOpen = false;
            modal.hidden = true;
            unlockPageScroll();
            setBackgroundInert(false);
            if (dialogLock.activeClose === close) dialogLock.activeClose = null;
            if (restoreFocus && lastFocused && typeof lastFocused.focus === 'function' && document.contains(lastFocused)) {
                lastFocused.focus({ preventScroll: true });
            }
            lastFocused = null;
        }

        document.querySelectorAll('.js-achievement-details').forEach(function (btn) {
            btn.addEventListener('click', function () {
                open(btn);
            });
        });

        if (closeBtn) closeBtn.addEventListener('click', function () { close(); });
        if (closeFooterBtn) closeFooterBtn.addEventListener('click', function () { close(); });
        if (linkEl) linkEl.addEventListener('click', function () { close(false); });

        modal.addEventListener('click', function (e) {
            if (e.target === modal) close();
        });

        document.addEventListener('keydown', function (e) {
            if (!isOpen) return;

            if (e.key === 'Escape') {
                e.preventDefault();
                close();
                return;
            }
            if (e.key === 'Tab') {
                trapTabFocus(e, dialog);
            }
        });
    }

    /* ------------------------------------------------------------------
       8. Lightweight hero constellation canvas (hero only)
       ------------------------------------------------------------------ */
    function initHeroCanvas() {
        var canvas = document.getElementById('hero-canvas');
        var hero = document.getElementById('home');
        if (!canvas || !hero || !canvas.getContext) return;

        var ctx = canvas.getContext('2d');
        var width = 0;
        var height = 0;
        var particles = [];
        var rafId = null;
        var inView = true;
        var pointer = { x: -9999, y: -9999, active: false };

        function buildParticles() {
            var count = Math.min(44, Math.max(18, Math.floor(width / 32)));
            particles = [];
            for (var i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.35,
                    vy: (Math.random() - 0.5) * 0.35,
                    r: Math.random() * 1.6 + 1,
                    violet: Math.random() > 0.65
                });
            }
        }

        function resize() {
            var rect = hero.getBoundingClientRect();
            width = Math.max(1, rect.width);
            height = Math.max(1, rect.height);
            var dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = width + 'px';
            canvas.style.height = height + 'px';
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            buildParticles();
        }

        function drawFrame(move) {
            ctx.clearRect(0, 0, width, height);
            var isDark = root.getAttribute('data-theme') !== 'light';
            var linkBase = isDark ? '56, 189, 248' : '2, 132, 199';
            var dotBase = isDark ? '125, 211, 252' : '3, 105, 161';
            var violetDot = isDark ? '167, 139, 250' : '124, 58, 237';
            var dotAlpha = isDark ? 0.55 : 0.4;
            var maxDist = Math.min(150, width * 0.22);
            var maxDistSq = maxDist * maxDist;

            for (var i = 0; i < particles.length; i++) {
                var p = particles[i];
                if (move) {
                    p.x += p.vx;
                    p.y += p.vy;
                    if (p.x < -10) p.x = width + 10;
                    if (p.x > width + 10) p.x = -10;
                    if (p.y < -10) p.y = height + 10;
                    if (p.y > height + 10) p.y = -10;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(' + (p.violet ? violetDot : dotBase) + ', ' + dotAlpha + ')';
                ctx.fill();

                for (var j = i + 1; j < particles.length; j++) {
                    var q = particles[j];
                    var dx = p.x - q.x;
                    var dy = p.y - q.y;
                    var dSq = dx * dx + dy * dy;
                    if (dSq < maxDistSq) {
                        var alpha = (1 - dSq / maxDistSq) * (isDark ? 0.18 : 0.14);
                        ctx.strokeStyle = 'rgba(' + linkBase + ', ' + alpha.toFixed(3) + ')';
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.stroke();
                    }
                }

                if (pointer.active) {
                    var pdx = p.x - pointer.x;
                    var pdy = p.y - pointer.y;
                    var pdSq = pdx * pdx + pdy * pdy;
                    if (pdSq < 32400) {
                        var pa = (1 - pdSq / 32400) * 0.28;
                        ctx.strokeStyle = 'rgba(' + linkBase + ', ' + pa.toFixed(3) + ')';
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(pointer.x, pointer.y);
                        ctx.stroke();
                    }
                }
            }
        }

        function loop() {
            rafId = null;
            if (reducedMotion || !inView || document.hidden) return;
            drawFrame(true);
            rafId = window.requestAnimationFrame(loop);
        }

        function startLoop() {
            if (rafId === null && !reducedMotion && inView && !document.hidden) {
                rafId = window.requestAnimationFrame(loop);
            }
        }

        function stopLoop() {
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        resize();

        if (reducedMotion) {
            canvas.style.display = 'none';
        } else {
            startLoop();
        }

        window.addEventListener('resize', function () {
            resize();
            if (!inView || reducedMotion) drawFrame(false);
        }, { passive: true });

        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            hero.addEventListener('pointermove', function (e) {
                var rect = hero.getBoundingClientRect();
                pointer.x = e.clientX - rect.left;
                pointer.y = e.clientY - rect.top;
                pointer.active = true;
            }, { passive: true });

            hero.addEventListener('pointerleave', function () {
                pointer.active = false;
            });
        }

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) stopLoop();
            else startLoop();
        });

        if (typeof motionQuery.addEventListener === 'function') {
            motionQuery.addEventListener('change', function (e) {
                if (e.matches) {
                    stopLoop();
                    canvas.style.display = 'none';
                } else {
                    canvas.style.display = '';
                    resize();
                    startLoop();
                }
            });
        }

        if ('IntersectionObserver' in window) {
            var io = new IntersectionObserver(function (entries) {
                inView = entries[0] ? entries[0].isIntersecting : true;
                if (inView) startLoop();
                else stopLoop();
            }, { threshold: 0 });
            io.observe(hero);
        }
    }

    function initSectionRouting(nav, scrollFx) {
        function scrollToSection(id, behavior, updateHashFallback) {
            if (id === 'home') {
                window.scrollTo({ top: 0, behavior: behavior || (reducedMotion ? 'auto' : 'smooth') });
                return true;
            }
            var target = document.getElementById(id);
            if (!target) return false;
            var header = document.getElementById('site-header');
            var offset = header ? header.offsetHeight + 12 : 92;
            var top = Math.max(0, target.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - offset);
            window.scrollTo({ top: top, behavior: behavior || (reducedMotion ? 'auto' : 'smooth') });
            return true;
        }

        function setSectionUrl(id, mode) {
            var path = pathForSection(id);
            var state = { section: id };
            try {
                if (mode === 'replace') window.history.replaceState(state, '', path);
                else window.history.pushState(state, '', path);
            } catch (e) { /* ignore */ }
        }

        function navigateToSection(id, mode, behavior) {
            if (SECTION_IDS.indexOf(id) === -1) return false;
            scrollToSection(id, behavior);
            setSectionUrl(id, mode || 'push');
            if (scrollFx && scrollFx.update) scrollFx.update();
            return true;
        }

        document.addEventListener('click', function (e) {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            var link = e.target.closest ? e.target.closest('a[href]') : null;
            if (!link) return;
            if (link.hasAttribute('download') || link.target === '_blank') return;
            var href = link.getAttribute('href') || '';
            if (!href || href.charAt(0) === '#' && href === '#main-content') return;
            if (href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0 || href.indexOf('https://wa.me/') === 0) return;

            var url;
            try { url = new URL(link.href, window.location.origin); } catch (err) { return; }
            if (url.origin !== window.location.origin) return;

            var id = sectionFromPath(url.pathname);
            var hashId = sectionFromHash(url.hash);
            if (url.hash === '#main-content') return;
            if (!id && hashId) id = hashId;
            if (!id && normalizePath(url.pathname) !== normalizePath(window.location.pathname)) return;
            if (!id) return;

            e.preventDefault();
            if (nav && nav.close) nav.close(false);
            navigateToSection(id, 'push', reducedMotion ? 'auto' : 'smooth');
        });

        window.addEventListener('popstate', function () {
            var id = getSectionFromLocation();
            scrollToSection(id, reducedMotion ? 'auto' : 'auto');
            if (scrollFx && scrollFx.update) scrollFx.update();
        });

        var initialHashId = sectionFromHash(window.location.hash);
        var initialId = getSectionFromLocation();
        if (initialHashId || (initialId && initialId !== 'home')) {
            try { window.history.scrollRestoration = 'manual'; } catch (e) { /* ignore */ }
            setSectionUrl(initialId, 'replace');
            window.setTimeout(function () {
                scrollToSection(initialId, 'auto');
                if (scrollFx && scrollFx.update) scrollFx.update();
            }, 0);
        } else if (normalizePath(window.location.pathname) === '/' && window.location.hash === '#home') {
            setSectionUrl('home', 'replace');
        }
    }

    function init() {
        initTheme();
        initTypewriter();
        var scrollFx = initScrollEffects();
        var nav = initNavigation();
        initReveal();
        initProjectFilters(scrollFx ? scrollFx.update : null);
        initModal();
        initLightbox();
        initAchievementDetails();
        initHeroCanvas();
        initSectionRouting(nav, scrollFx);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
