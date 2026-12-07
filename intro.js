(function () {
    const CONFIG = {
        logoMain: "M",
        logoSparkle: "✦",
        greeting: "Hi, I'm Minahil Iftikhar",
        bioHtml: "A Software Engineering student interested in <strong>Machine Learning</strong>, <strong>Computer Vision</strong> &amp; <strong>AI</strong>.",
        durationMs: 2500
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
            background: radial-gradient(circle at top, #2a1942 0%, #171329 58%, #0d0a1a 100%);
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
            opacity: 1;
            visibility: visible;
            transition: opacity 0.5s ease, transform 0.5s ease, visibility 0.5s ease;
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
            max-width: 540px;
            width: 100%;
            text-align: center;
        }

        .intro-logo-wrap {
            font-family: 'Playfair Display', Georgia, serif;
            font-size: clamp(3.2rem, 13vw, 4.8rem);
            font-weight: 700;
            line-height: 1;
            margin-bottom: 20px;
            color: #ffffff;
            animation: introLogoPop 0.75s cubic-bezier(0.34, 1.56, 0.64, 1) both;
        }

        .intro-logo-wrap .intro-sparkle {
            color: #956CE6;
            font-size: 0.62em;
            vertical-align: super;
            display: inline-block;
            animation: introSparklePulse 1.6s ease-in-out infinite;
        }

        .intro-greeting {
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            font-size: clamp(1.3rem, 5vw, 1.8rem);
            font-weight: 700;
            margin-bottom: 10px;
            color: #ffffff;
            opacity: 0;
            animation: introRiseIn 0.65s ease 0.35s forwards;
        }

        .intro-bio {
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            font-size: clamp(0.95rem, 3.8vw, 1.12rem);
            line-height: 1.65;
            color: #d8d2ee;
            margin: 0 auto 26px;
            max-width: 460px;
            opacity: 0;
            animation: introRiseIn 0.65s ease 0.85s forwards;
        }

        .intro-bio strong {
            color: #c4b5fd;
            font-weight: 600;
        }

        .intro-bar-track {
            width: min(230px, 72vw);
            height: 4px;
            background: rgba(255, 255, 255, 0.14);
            border-radius: 999px;
            margin: 0 auto;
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
            background: rgba(255, 255, 255, 0.12);
            color: #ffffff;
            border: 1px solid rgba(255, 255, 255, 0.25);
            padding: 8px 15px;
            border-radius: 999px;
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            font-size: 12.5px;
            font-weight: 600;
            cursor: pointer;
            backdrop-filter: blur(6px);
            transition: background 0.2s ease, transform 0.2s ease;
        }

        #intro-skip-btn:hover {
            background: rgba(149, 108, 230, 0.45);
            transform: translateY(-1px);
        }

        @keyframes introLogoPop {
            0% {
                opacity: 0;
                transform: scale(0.45) translateY(14px);
            }
            70% {
                opacity: 1;
                transform: scale(1.08) translateY(-2px);
            }
            100% {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }

        @keyframes introSparklePulse {
            0%, 100% { transform: scale(1) rotate(0deg); }
            50% { transform: scale(1.2) rotate(12deg); }
        }

        @keyframes introRiseIn {
            from {
                opacity: 0;
                transform: translateY(14px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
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
            <p class="intro-greeting">${CONFIG.greeting}</p>
            <p class="intro-bio">${CONFIG.bioHtml}</p>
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
