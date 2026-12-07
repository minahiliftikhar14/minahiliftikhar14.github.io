(function () {
    const CONFIG = {
        logoMain: "M",
        logoSparkle: "✦",
        greeting: "Hi, I'm Minahil Iftikhar",
        roleOne: "Software Engineering Student",
        roleTwo: "Aspiring ML Researcher",
        interestsHtml: "Exploring <strong>Machine Learning</strong>, <strong>Computer Vision</strong> &amp; <strong>Robotics</strong>",
        mission: "I build intelligent, user-centered, impactful, and delightful solutions through code and creativity.",
        durationMs: 11500
    };

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const style = document.createElement("style");
    style.id = "intro-preloader-styles";
    style.textContent = `
        #intro-preloader {
            position: fixed;
            inset: 0;
            z-index: 99999;
            background: radial-gradient(circle at top, #2c1847 0%, #171329 58%, #0d0a1a 100%);
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
            opacity: 1;
            visibility: visible;
            transition: opacity 0.6s ease, transform 0.6s ease, visibility 0.6s ease;
        }

        #intro-preloader.is-leaving {
            opacity: 0;
            transform: translateY(-20px) scale(0.98);
            visibility: hidden;
            pointer-events: none;
        }

        body.intro-scroll-lock {
            overflow: hidden !important;
        }

        .intro-card {
            max-width: 600px;
            width: 100%;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 12px;
        }

        .intro-logo-wrap {
            font-family: 'Playfair Display', Georgia, serif;
            font-size: clamp(3.4rem, 13vw, 5rem);
            font-weight: 700;
            line-height: 1;
            margin-bottom: 6px;
            color: #ffffff;
            opacity: 0;
            animation: introPopStep 0.75s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s forwards;
        }

        .intro-logo-wrap .intro-sparkle {
            color: #956CE6;
            font-size: 0.62em;
            vertical-align: super;
            display: inline-block;
            animation: introSparklePulse 2s ease-in-out infinite;
        }

        .intro-step {
            opacity: 0;
            transform: translateY(18px) scale(0.92);
        }

        .intro-greeting {
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            font-size: clamp(1.35rem, 5vw, 1.95rem);
            font-weight: 700;
            color: #ffffff;
            animation: introPopStep 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 1.8s forwards;
        }

        .intro-role-one {
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            font-size: clamp(1.02rem, 4vw, 1.28rem);
            font-weight: 600;
            color: #e6defd;
            animation: introPopStep 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 3.4s forwards;
        }

        .intro-role-two {
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            font-size: clamp(1.02rem, 4vw, 1.28rem);
            font-weight: 600;
            color: #c4b5fd;
            animation: introPopStep 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 5.0s forwards;
        }

        .intro-interests {
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            font-size: clamp(0.95rem, 3.8vw, 1.14rem);
            line-height: 1.55;
            color: #e2dafc;
            margin-top: 4px;
            padding: 8px 18px;
            border-radius: 999px;
            background: rgba(149, 108, 230, 0.18);
            border: 1px solid rgba(196, 181, 253, 0.28);
            animation: introPopStep 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 6.6s forwards;
        }

        .intro-interests strong {
            color: #ffffff;
            font-weight: 700;
        }

        .intro-mission {
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            font-size: clamp(0.96rem, 3.8vw, 1.14rem);
            line-height: 1.65;
            color: #dcd5f5;
            max-width: 520px;
            margin-top: 6px;
            animation: introPopStep 0.75s cubic-bezier(0.22, 1, 0.36, 1) 8.2s forwards;
        }

        .intro-bar-track {
            width: min(260px, 75vw);
            height: 4px;
            background: rgba(255, 255, 255, 0.14);
            border-radius: 999px;
            margin-top: 22px;
            overflow: hidden;
        }

        .intro-bar-fill {
            width: 0%;
            height: 100%;
            background: linear-gradient(90deg, #956CE6, #c4b5fd);
            border-radius: 999px;
            animation: introProgress ${CONFIG.durationMs}ms linear forwards;
        }

        #intro-skip-btn {
            position: fixed;
            top: max(16px, env(safe-area-inset-top));
            right: max(16px, env(safe-area-inset-right));
            z-index: 100000;
            background: rgba(255, 255, 255, 0.14);
            color: #ffffff;
            border: 1px solid rgba(255, 255, 255, 0.28);
            padding: 8px 16px;
            border-radius: 999px;
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            font-size: 12.5px;
            font-weight: 600;
            cursor: pointer;
            backdrop-filter: blur(6px);
            transition: background 0.2s ease, transform 0.2s ease;
        }

        #intro-skip-btn:hover {
            background: rgba(149, 108, 230, 0.5);
            transform: translateY(-1px);
        }

        @keyframes introPopStep {
            0% {
                opacity: 0;
                transform: translateY(18px) scale(0.88);
            }
            70% {
                opacity: 1;
                transform: translateY(-2px) scale(1.03);
            }
            100% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        @keyframes introSparklePulse {
            0%, 100% { transform: scale(1) rotate(0deg); }
            50% { transform: scale(1.22) rotate(14deg); }
        }

        @keyframes introProgress {
            from { width: 0%; }
            to { width: 100%; }
        }
    `;

    const overlay = document.createElement("div");
    overlay.id = "intro-preloader";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "Welcome introduction");
    overlay.innerHTML = `
        <button type="button" id="intro-skip-btn">Skip to Home &rarr;</button>
        <div class="intro-card">
            <div class="intro-logo-wrap">${CONFIG.logoMain}<span class="intro-sparkle">${CONFIG.logoSparkle}</span></div>
            <p class="intro-step intro-greeting">${CONFIG.greeting}</p>
            <p class="intro-step intro-role-one">${CONFIG.roleOne}</p>
            <p class="intro-step intro-role-two">${CONFIG.roleTwo}</p>
            <p class="intro-step intro-interests">${CONFIG.interestsHtml}</p>
            <p class="intro-step intro-mission">${CONFIG.mission}</p>
            <div class="intro-bar-track">
                <div class="intro-bar-fill"></div>
            </div>
        </div>
    `;

    function mountIntro() {
        if (!document.body || document.getElementById("intro-preloader")) return;
        document.head.appendChild(style);
        document.body.prepend(overlay);
        document.body.classList.add("intro-scroll-lock");

        let closed = false;
        const closeIntro = () => {
            if (closed) return;
            closed = true;
            overlay.classList.add("is-leaving");
            document.body.classList.remove("intro-scroll-lock");
            window.scrollTo({ top: 0, behavior: "instant" });
            setTimeout(() => {
                overlay.remove();
                style.remove();
            }, 550);
        };

        const skipBtn = document.getElementById("intro-skip-btn");
        if (skipBtn) {
            skipBtn.addEventListener("click", closeIntro);
        }

        setTimeout(closeIntro, CONFIG.durationMs);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountIntro);
    } else {
        mountIntro();
    }
})();
