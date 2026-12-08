/* ==========================================================================
   Shri Harish V M — Portfolio Application
   All interactive behaviour, organized into small init functions and
   guarded so a missing element or CDN never throws.
   ========================================================================== */

(function () {
    "use strict";

    var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------------------------------------------------------------- Theme */

    function applyTheme(theme) {
        var isLight = theme === "light";
        document.body.classList.toggle("light-mode", isLight);

        var toggle = document.getElementById("theme-toggle");
        if (!toggle) return;

        toggle.setAttribute("aria-pressed", String(isLight));
        toggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");

        var icon = toggle.querySelector(".theme-icon");
        if (icon) icon.textContent = isLight ? "\u2600\uFE0F" : "\uD83C\uDF19";
    }

    function initTheme() {
        var toggle = document.getElementById("theme-toggle");
        if (!toggle) return;

        var saved = null;
        try {
            saved = localStorage.getItem("theme");
        } catch (e) {
            saved = null;
        }

        if (saved === "light" || saved === "dark") {
            applyTheme(saved);
        } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
            applyTheme("light");
        } else {
            applyTheme("dark");
        }

        toggle.addEventListener("click", function () {
            var next = document.body.classList.contains("light-mode") ? "dark" : "light";
            applyTheme(next);
            try {
                localStorage.setItem("theme", next);
            } catch (e) {
                /* storage unavailable — theme still applies for this session */
            }
        });
    }

    /* ------------------------------------------------------------- Navigation */

    function initNav() {
        var navCollapse = document.getElementById("menu");
        var navLinks = document.querySelectorAll(".navbar-nav .nav-link");

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                if (!navCollapse || typeof bootstrap === "undefined") return;
                var collapse = bootstrap.Collapse.getInstance(navCollapse);
                if (collapse && navCollapse.classList.contains("show")) {
                    collapse.hide();
                }
            });
        });

        var sections = document.querySelectorAll("section[id]");
        if (!sections.length) return;

        function updateActive() {
            var current = "home";
            sections.forEach(function (section) {
                if (window.scrollY >= section.offsetTop - 200) {
                    current = section.id;
                }
            });
            navLinks.forEach(function (link) {
                link.classList.toggle("active", link.getAttribute("href") === "#" + current);
            });
        }

        window.addEventListener("scroll", updateActive, { passive: true });
        updateActive();
    }

    /* --------------------------------------------------------- Back to top */

    function initBackToTop() {
        var backTop = document.getElementById("back-to-top");
        if (!backTop) return;

        window.addEventListener(
            "scroll",
            function () {
                backTop.classList.toggle("show", window.scrollY > 300);
            },
            { passive: true }
        );

        backTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        });
    }

    /* ------------------------------------------------------ Scroll progress */

    function initScrollProgress() {
        var progressBar = document.getElementById("scroll-progress");
        if (!progressBar) return;

        window.addEventListener(
            "scroll",
            function () {
                var scrollTop = window.scrollY || document.documentElement.scrollTop;
                var docHeight = document.documentElement.scrollHeight - window.innerHeight;
                var scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
                progressBar.style.width = scrolled + "%";
            },
            { passive: true }
        );
    }

    /* ------------------------------------------------------- Hero entrance */

    function initHeroEntrance() {
        if (prefersReducedMotion) return;
        window.addEventListener("load", function () {
            var hero = document.querySelector(".hero");
            if (hero) hero.classList.add("loaded");
        });
    }

    /* --------------------------------------------------------------- Typed */

    function initTyped() {
        if (prefersReducedMotion || typeof Typed === "undefined") return;
        if (!document.querySelector(".typing")) return;

        new Typed(".typing", {
            strings: ["M.Sc.AI Student", "AI Chatbot Developer", "Web Developer"],
            typeSpeed: 80,
            backSpeed: 50,
            loop: true
        });
    }

    /* -------------------------------------------------------- ScrollReveal */

    function initScrollReveal() {
        if (prefersReducedMotion || typeof ScrollReveal === "undefined") return;

        ScrollReveal().reveal(".card", {
            delay: 200,
            distance: "50px",
            duration: 1000,
            origin: "bottom",
            interval: 200
        });

        ScrollReveal().reveal(".section-title", {
            delay: 100,
            distance: "30px",
            duration: 800,
            origin: "bottom",
            interval: 120,
            afterReveal: function (el) {
                el.classList.add("title-revealed");
            }
        });

        ScrollReveal().reveal(".about-img", {
            delay: 200,
            distance: "40px",
            duration: 900,
            origin: "left"
        });

        ScrollReveal().reveal(".about-content", {
            delay: 250,
            distance: "40px",
            duration: 900,
            origin: "right"
        });

        ScrollReveal().reveal(".timeline-group, .timeline-item", {
            delay: 150,
            distance: "40px",
            duration: 800,
            origin: "bottom",
            interval: 120
        });

        ScrollReveal().reveal(".skill-chip", {
            delay: 100,
            distance: "0px",
            scale: 0.92,
            duration: 700,
            interval: 60,
            reset: false
        });

        ScrollReveal().reveal(".project-img", {
            delay: 100,
            distance: "0px",
            scale: 1.15,
            duration: 900,
            origin: "center"
        });

        ScrollReveal().reveal(".contact-info p, .footer-icons a", {
            delay: 150,
            distance: "30px",
            duration: 700,
            origin: "bottom",
            interval: 120
        });
    }

    /* ----------------------------------------------------------- Particles */

    function initParticles() {
        if (prefersReducedMotion || typeof particlesJS === "undefined") return;
        if (!document.getElementById("particles-js")) return;

        var small = window.innerWidth < 768;

        particlesJS("particles-js", {
            particles: {
                number: { value: small ? 30 : 80 },
                color: { value: "#38bdf8" },
                shape: { type: "circle" },
                opacity: { value: 0.5 },
                size: { value: 3 },
                line_linked: {
                    enable: true,
                    distance: small ? 90 : 150,
                    color: "#38bdf8",
                    opacity: 0.4,
                    width: 1
                },
                move: { enable: true, speed: 3 }
            },
            interactivity: {
                events: {
                    onhover: { enable: true, mode: "repulse" },
                    onclick: { enable: true, mode: "push" }
                }
            },
            retina_detect: true
        });
    }

    /* -------------------------------------------------------------- Matrix */

    function initMatrix() {
        var canvas = document.getElementById("matrix");
        if (!canvas) return;

        if (window.innerWidth < 768) {
            canvas.style.display = "none";
            return;
        }
        if (prefersReducedMotion) return;

        var ctx = canvas.getContext("2d");
        if (!ctx) return;

        var letters = "01";
        var fontSize = 14;
        var columns = 0;
        var drops = [];

        function resize() {
            canvas.height = window.innerHeight;
            canvas.width = window.innerWidth;
            columns = Math.floor(canvas.width / fontSize);
            drops = [];
            for (var x = 0; x < columns; x++) drops[x] = 1;
        }

        resize();

        var lastFrame = 0;

        function draw(ts) {
            requestAnimationFrame(draw);
            if (document.hidden) return;
            if (ts - lastFrame < 33) return;
            lastFrame = ts;

            ctx.fillStyle = "rgba(0,0,0,0.05)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "#0f0";
            ctx.font = fontSize + "px monospace";

            for (var i = 0; i < drops.length; i++) {
                var text = letters[Math.floor(Math.random() * letters.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        window.addEventListener("resize", resize, { passive: true });
        requestAnimationFrame(draw);
    }

    /* ------------------------------------------------------ Visibility pause */

    function initVisibilityPause() {
        document.addEventListener("visibilitychange", function () {
            document.documentElement.classList.toggle("paused", document.hidden);

            if (window.pJSDom && window.pJSDom[0] && window.pJSDom[0].pJS) {
                if (document.hidden) {
                    window.pJSDom[0].pJS.pause();
                } else {
                    window.pJSDom[0].pJS.play();
                }
            }
        });
    }

    /* ------------------------------------------------------- Timeline draw */

    function initTimeline() {
        var timeline = document.querySelector(".timeline");
        if (!timeline || prefersReducedMotion) return;

        function drawTimeline() {
            var rect = timeline.getBoundingClientRect();
            var vh = window.innerHeight;
            var progress = Math.min(1, Math.max(0, (vh - rect.top) / (rect.height + vh * 0.6)));
            timeline.style.setProperty("--draw", progress);
        }

        window.addEventListener("scroll", drawTimeline, { passive: true });
        window.addEventListener("resize", drawTimeline, { passive: true });
        drawTimeline();
    }

    /* ------------------------------------------------------ Blob parallax */

    function initBlobParallax() {
        if (prefersReducedMotion) return;
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

        var blobs = document.querySelectorAll(".blob");
        if (!blobs.length) return;

        window.addEventListener(
            "pointermove",
            function (e) {
                var x = e.clientX / window.innerWidth - 0.5;
                var y = e.clientY / window.innerHeight - 0.5;

                blobs.forEach(function (blob, i) {
                    var depth = (i + 1) * 15;
                    blob.style.setProperty("--px", (x * depth).toFixed(1) + "px");
                    blob.style.setProperty("--py", (y * depth).toFixed(1) + "px");
                });
            },
            { passive: true }
        );
    }

    /* -------------------------------------------------------------- Ripple */

    function initRipple() {
        document.querySelectorAll(".btn-custom, .btn-project").forEach(function (btn) {
            btn.addEventListener("pointerdown", function (e) {
                var ripple = document.createElement("span");
                ripple.className = "ripple";
                var rect = btn.getBoundingClientRect();
                ripple.style.left = e.clientX - rect.left + "px";
                ripple.style.top = e.clientY - rect.top + "px";
                btn.appendChild(ripple);
                setTimeout(function () {
                    ripple.remove();
                }, 650);
            });
        });
    }

    /* ------------------------------------------------------------- Bootstrap */

    function init() {
        initTheme();
        initNav();
        initBackToTop();
        initScrollProgress();
        initHeroEntrance();
        initTyped();
        initScrollReveal();
        initParticles();
        initMatrix();
        initVisibilityPause();
        initTimeline();
        initBlobParallax();
        initRipple();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
