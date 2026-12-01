
(function () {
    var script = document.currentScript;
    var ACTIVE = script ? script.dataset.active : 'home';

    var PAGES = [
        { id: 'home', label: 'Home', icon: 'home', href: 'index.html', ready: true },
        { id: 'builder', label: 'Mission Builder', icon: 'rocket_launch', href: 'mission-builder.html', ready: true },
        { id: 'results', label: 'Results', icon: 'bar_chart', href: 'results.html', ready: true },
        { id: 'validation', label: 'Validation', icon: 'verified_user', href: 'validation.html', ready: true },
        { id: 'methodology', label: 'Methodology', icon: 'menu_book', href: 'methodology.html', ready: true }
    ];

    var style = document.createElement('style');
    style.textContent = `
        .nav-capsule {
            background: rgba(15,23,22,.82);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255,255,255,.07);
            box-shadow: 0 16px 40px -10px rgba(0,0,0,.65),
                        inset 0 1px 0 rgba(255,255,255,.08);
            transition: transform .4s cubic-bezier(.16,1,.3,1),
                        opacity .4s ease,
                        background .3s ease;
        }

        .nav-capsule.nav-scrolled-down {
            transform: translate(-50%,-130%);
            opacity: 0;
        }

        .nav-capsule.nav-scrolled-up {
            transform: translate(-50%,0);
            opacity: 1;
            background: rgba(13,20,19,.96);
        }

        .mobile-nav-panel {
            display: none;
            flex-direction: column;
            gap: 5px;
            padding: 12px 0 4px;
            border-top: 1px solid rgba(255,255,255,.09);
            margin-top: 12px;
        }

        .mobile-nav-panel.open {
            display: flex;
        }

        .mobile-nav-link {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 14px;
            border-radius: 12px;
            color: #cbd5d1;
            font-size: 14px;
            transition: .2s ease;
        }

        .mobile-nav-link:hover {
            background: rgba(255,255,255,.07);
            color: white;
        }

        .mobile-nav-link.active {
            background: rgba(38,61,53,.75);
            color: white;
        }

        .mobile-nav-link.active .mobile-nav-icon {
            color: #e8a34a;
        }

        .mobile-menu-button {
            width: 40px;
            height: 40px;
            display: none;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            color: white;
            background: rgba(255,255,255,.07);
            border: 1px solid rgba(255,255,255,.1);
            cursor: pointer;
            flex-shrink: 0;
        }

        @media (max-width: 767px) {
            #main-header {
                top: 10px !important;
                width: calc(100% - 24px) !important;
                max-width: 520px !important;
                padding: 10px 13px !important;
                border-radius: 20px !important;
            }

            #main-header .desktop-nav {
                display: none !important;
            }

            #main-header .mobile-menu-button {
                display: flex;
            }

            #main-header .start-mission {
                padding: 9px 12px !important;
                font-size: 11px !important;
                white-space: nowrap;
            }

            #main-header .nav-logo {
                width: 43px !important;
                height: 36px !important;
            }

            #main-header .nav-main-row {
                gap: 8px !important;
            }
        }

        @media (max-width: 360px) {
            #main-header .start-mission {
                padding: 8px 9px !important;
                font-size: 10px !important;
            }

            #main-header .mobile-menu-button {
                width: 36px;
                height: 36px;
            }
        }
    `;
    document.head.appendChild(style);

    function makeLinks(mobile) {
        return PAGES.map(function (p) {
            var active = p.id === ACTIVE;

            if (mobile) {
                return `
                    <a href="${p.href}"
                       class="mobile-nav-link ${active ? 'active' : ''}">
                        <span class="material-symbols-outlined mobile-nav-icon">
                            ${p.icon}
                        </span>
                        <span>${p.label}</span>
                        ${active ? '<span class="ml-auto text-[10px] text-amber-400">CURRENT</span>' : ''}
                    </a>
                `;
            }

            var icon = '<span class="material-symbols-outlined text-[17px]">' + p.icon + '</span>';

            return `
                <a href="${p.href}"
                   class="relative px-3.5 py-1.5 flex items-center gap-2 text-[13px] font-medium
                   ${active
                       ? 'text-white'
                       : 'text-slate-300 hover:text-white hover:bg-white/5 rounded-full transition-colors'}">
                    ${icon}
                    <span>${p.label}</span>
                    ${active
                        ? '<span class="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-amber-600 via-orange-500 to-amber-500 rounded-full"></span>'
                        : ''}
                </a>
            `;
        }).join('');
    }

    var html = `
        <header id="main-header"
            class="fixed top-5 left-1/2 -translate-x-1/2 z-50
                   w-[94%] max-w-[1240px] nav-capsule rounded-full
                   px-4 sm:px-6 py-2.5 sm:py-3">

            <div class="nav-main-row flex items-center justify-between gap-4">

                <a href="index.html" class="flex items-center gap-2.5 flex-shrink-0">
                    <img src="image/logo.png"
                         alt="TwinWorld Logo"
                         class="nav-logo w-15 h-10 object-contain">
                </a>

                <nav class="desktop-nav hidden md:flex items-center gap-1 lg:gap-2">
                    ${makeLinks(false)}
                </nav>

                <div class="flex items-center gap-2">

                    <a href="mission-builder.html"
                       class="start-mission inline-flex items-center gap-1.5
                              px-4 sm:px-5 py-1.5 sm:py-2 rounded-full
                              font-medium text-xs sm:text-[13px]
                              text-emerald-100 bg-[#263D35]
                              hover:bg-[#2d493f]
                              border border-emerald-500/30
                              hover:border-emerald-400/50 transition-all">
                        <span>Start Mission</span>
                        <span class="material-symbols-outlined text-[15px] -rotate-45">
                            arrow_forward
                        </span>
                    </a>

                    <button id="mobile-menu-button"
                        class="mobile-menu-button"
                        type="button"
                        aria-label="Open navigation menu"
                        aria-expanded="false">
                        <span id="mobile-menu-icon"
                              class="material-symbols-outlined text-[23px]">
                            menu
                        </span>
                    </button>

                </div>
            </div>

            <nav id="mobile-nav-panel" class="mobile-nav-panel">
                ${makeLinks(true)}
            </nav>

        </header>
    `;

    document.body.insertAdjacentHTML('afterbegin', html);

    var header = document.getElementById('main-header');
    var menuButton = document.getElementById('mobile-menu-button');
    var menuPanel = document.getElementById('mobile-nav-panel');
    var menuIcon = document.getElementById('mobile-menu-icon');

    // Mobile menu toggle
    menuButton.addEventListener('click', function () {
        var isOpen = menuPanel.classList.toggle('open');

        menuButton.setAttribute('aria-expanded', isOpen);
        menuButton.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );

        menuIcon.textContent = isOpen ? 'close' : 'menu';
    });

    // Close menu after selecting a page
    menuPanel.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            menuPanel.classList.remove('open');
            menuButton.setAttribute('aria-expanded', 'false');
            menuIcon.textContent = 'menu';
        });
    });

    // Hide on scroll down, show on scroll up
    var lastY = window.scrollY;

    window.addEventListener('scroll', function () {
        var y = window.scrollY;

        if (y <= 60) {
            header.classList.remove('nav-scrolled-down', 'nav-scrolled-up');
        } else if (y > lastY && y > 150) {
            header.classList.add('nav-scrolled-down');
            header.classList.remove('nav-scrolled-up');
        } else if (y < lastY) {
            header.classList.remove('nav-scrolled-down');
            header.classList.add('nav-scrolled-up');
        }

        lastY = y;
    }, { passive: true });

})();
