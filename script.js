/* =========================================
   Wajhad Hussain Portfolio
   Interactive JavaScript
========================================= */

/* ---------- SETTINGS (edit these) ---------- */



// Rotating titles in the hero. effect: type | scramble | slide | flip | blur | zoom
const ROLES = [
    { text: "Software Developer", effect: "type" },
    { text: "AI Enthusiast",      effect: "scramble" },
    { text: "Python Developer",   effect: "slide" },
    { text: "Web Developer",      effect: "flip" },
    { text: "ML & DL Learner",    effect: "blur" },
    { text: "Android Developer",  effect: "zoom" },
    { text: "Problem Solver",     effect: "type" },
    { text: "Tech Explorer",      effect: "scramble" }
];

/* ------------------------------------------ */

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
try {

    const $ = id => document.getElementById(id);
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));


    /* ================= ROTATING TITLES ================= */

    const roleEl = $("typingText");
    const cursorEl = document.querySelector(".hero-role .cursor");

    const setCursor = visible => {
        if (cursorEl) cursorEl.classList.toggle("hide", !visible);
    };

    const playEffect = async (role) => {

        const text = role.text;

        if (role.effect === "type") {

            setCursor(true);
            roleEl.className = "role-text";
            roleEl.textContent = "";

            for (let i = 1; i <= text.length; i++) {
                roleEl.textContent = text.slice(0, i);
                await sleep(85);
            }

            await sleep(1500);

            for (let i = text.length - 1; i >= 0; i--) {
                roleEl.textContent = text.slice(0, i);
                await sleep(40);
            }

            await sleep(250);
            return;
        }

        setCursor(false);

        if (role.effect === "scramble") {

            const chars = "01<>/{}#*+=?";
            roleEl.className = "role-text";

            // letters "decode" one by one
            for (let step = 0; step <= text.length; step++) {
                for (let frame = 0; frame < 3; frame++) {
                    let out = "";
                    for (let i = 0; i < text.length; i++) {
                        if (i < step || text[i] === " ") {
                            out += text[i];
                        } else {
                            out += chars[Math.floor(Math.random() * chars.length)];
                        }
                    }
                    roleEl.textContent = out;
                    await sleep(35);
                }
            }

            roleEl.textContent = text;
            roleEl.classList.add("fx-glitch");
            await sleep(1500);
            roleEl.className = "role-text fx-fade-out";
            await sleep(500);
            return;
        }

        // CSS based effects: slide, flip, blur, zoom
        roleEl.textContent = text;
        roleEl.className = "role-text fx-" + role.effect + "-in";
        await sleep(2200);
        roleEl.className = "role-text fx-" + role.effect + "-out";
        await sleep(600);
    };

    const runRoles = async () => {

        let i = 0;
        roleEl.textContent = "";
        await sleep(900);

        while (true) {
            await playEffect(ROLES[i]);
            i = (i + 1) % ROLES.length;
        }
    };

    if (roleEl) runRoles();


    /* ================= NAVBAR + PROGRESS ================= */

    const navbar = $("navbar");
    const topButton = $("topButton");

    const progress = document.createElement("div");
    progress.className = "scroll-progress";
    document.body.appendChild(progress);

    const onScroll = () => {

        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;

        if (navbar) navbar.classList.toggle("scrolled", y > 30);
        if (topButton) topButton.classList.toggle("show", y > 500);

        progress.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (topButton) {
        topButton.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }


    /* ================= MOBILE MENU ================= */

    const menuToggle = $("menuToggle");
    const navLinks = $("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });
    }

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            if (navLinks) navLinks.classList.remove("open");
        });
    });


    /* ================= ACTIVE NAVIGATION ================= */

    const navItems = document.querySelectorAll(".nav-link");

    const sectionObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            navItems.forEach(item => item.classList.remove("active"));

            const active = document.querySelector(
                '.nav-link[href="#' + entry.target.id + '"]'
            );

            if (active) active.classList.add("active");
        });

    }, { rootMargin: "-35% 0px -55% 0px" });

    document.querySelectorAll("section[id]").forEach(section => {
        sectionObserver.observe(section);
    });


    /* ================= SCROLL ANIMATIONS (EVERY SECTION) ================= */

    // Hero text has its own load animation
    const heroContent = document.querySelector(".hero-content");
    if (heroContent) heroContent.classList.remove("reveal");

    // Give extra blocks the reveal class so every part of the page animates
    const makeReveal = (selector, style) => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add("reveal");
            if (style) el.classList.add(style);
        });
    };

    makeReveal(".section-heading", "from-left");
    makeReveal(".hero-visual", "zoom");
    makeReveal(".about-main", "from-left");
    makeReveal(".info-card", "from-right");
    makeReveal(".skill-card", "zoom");
    makeReveal(".timeline-item", "from-left");
    makeReveal(".certificate-card", "zoom");
    makeReveal(".contact-box", "zoom");
    makeReveal(".whatsapp-box", "from-left");
    makeReveal(".contact-form label", "from-right");
    makeReveal(".submit-btn", "zoom");
    makeReveal(".contact-links", "");
    makeReveal(".footer", "");

    document.querySelectorAll(".project-card").forEach((card, i) => {
        card.classList.add("reveal", i % 2 === 0 ? "from-left" : "from-right");
    });

    // Stagger items that sit next to each other
    const stagger = (selector, step, perRow) => {
        document.querySelectorAll(selector).forEach((el, i) => {
            el.style.setProperty("--d", (i % perRow) * step + "s");
        });
    };

    stagger(".skill-card", 0.12, 3);
    stagger(".info-card", 0.15, 3);
    stagger(".certificate-card", 0.12, 3);
    stagger(".contact-form label", 0.1, 4);

    // Animate when entering the screen, and again when scrolling back to it
    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
                entry.target.classList.add("visible");
            } else if (!entry.isIntersecting) {
                entry.target.classList.remove("visible");
            }
        });

    }, { threshold: [0, 0.1], rootMargin: "0px 0px -30px 0px" });

    document.querySelectorAll(".reveal").forEach(el => {
        revealObserver.observe(el);
    });

    // Timeline line draws itself
    const timeline = document.querySelector(".timeline");

    if (timeline) {
        new IntersectionObserver(entries => {
            entries.forEach(entry => {
                timeline.classList.toggle("drawn", entry.isIntersecting);
            });
        }, { threshold: 0.1 }).observe(timeline);
    }


    /* ================= MOUSE GLOW ================= */

    if (window.matchMedia("(hover: hover)").matches) {

        const glow = document.createElement("div");
        glow.className = "cursor-glow";
        document.body.appendChild(glow);

        let mx = 0, my = 0, ticking = false;

        window.addEventListener("mousemove", e => {

            mx = e.clientX;
            my = e.clientY;

            if (!ticking) {
                requestAnimationFrame(() => {
                    glow.style.left = mx + "px";
                    glow.style.top = my + "px";
                    glow.classList.add("on");
                    ticking = false;
                });
                ticking = true;
            }
        });

        document.addEventListener("mouseleave", () => glow.classList.remove("on"));
    }


    /* ================= CONTACT FORM ================= */

    const contactForm = $("contactForm");
    const formNote = $("formNote");

    const note = (text, ok) => {
        if (!formNote) return;
        formNote.textContent = text;
        formNote.style.color = ok ? "#34d399" : "#f87171";
    };

    if (contactForm) {

        contactForm.addEventListener("submit", async event => {

            event.preventDefault();

            const name = $("name").value.trim();
            const email = $("email").value.trim();
            const subject = $("subject").value.trim();
            const message = $("message").value.trim();

            // Option A: Formspree (your email stays hidden)
            if (FORM_ENDPOINT) {

                try {
                    const response = await fetch(FORM_ENDPOINT, {
                        method: "POST",
                        headers: { "Content-Type": "application/json", "Accept": "application/json" },
                        body: JSON.stringify({ name, email, subject, message })
                    });

                    if (response.ok) {
                        note("Thank you! Your message has been sent.", true);
                        contactForm.reset();
                    } else {
                        note("Could not send. Please try WhatsApp instead.", false);
                    }
                } catch (error) {
                    note("Network problem. Please try WhatsApp instead.", false);
                }

                return;
            }

            // Option B: open WhatsApp with the message already written
            const text =
                "Hello Wajhad, I'm " + name + " (" + email + ").\n" +
                "Subject: " + subject + "\n\n" + message;

            window.open(
                "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text),
                "_blank",
                "noopener"
            );

            note("Opening WhatsApp with your message...", true);
            contactForm.reset();
        });
    }


    /* ================= CURRENT YEAR ================= */

    const year = $("year");
    if (year) year.textContent = new Date().getFullYear();

} catch (error) {

    // If anything goes wrong, show the whole page normally
    console.error(error);
    document.documentElement.classList.remove("js");
}
});