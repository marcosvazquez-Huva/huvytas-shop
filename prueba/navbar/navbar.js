document.addEventListener("DOMContentLoaded", () => {
  const navbarContainer = document.getElementById('navbar-container');
  
  if (navbarContainer) {
    navbarContainer.innerHTML = `
      <header id="mainNavbar" class="fixed top-0 left-0 right-0 z-50 h-20 flex items-center border-b border-transparent nav-transparent">
        <div class="max-w-[1240px] w-full mx-auto px-6 flex items-center justify-between">
          
          <!-- Logo -->
          <a href="https://huvytas.shop/prueba" class="flex items-center">
            <img id="navbarLogo" src="/prueba/img/Logo_G_2.png" alt="Logo Huvytas Advertising" alt="Logo Huvytas Advertising" class="h-8 sm:h-9 w-auto object-contain transition-opacity duration-300 hover:opacity-90"/>
          </a>

          <!-- Menú Central Desktop (Único elemento ampliado a text-base) -->
          <nav class="hidden md:flex items-center gap-10">
            <a href="/prueba/brands" class="nav-link text-base font-medium transition-colors" title="Persuadir a marcas para contratar nuestros servicios">Brands</a>
            <a href="/prueba/channels" class="nav-link text-base font-medium transition-colors" title="Presentar nuestros canales y Media Kits">Channels</a>
            <a href="/prueba/about" class="nav-link text-base font-medium transition-colors" title="Contar nuestra historia y evolución">About</a>
          </nav>

          <!-- Zona Derecha: Botón Contacto (conserva su tamaño original text-xs) + Icono Hamburguesa -->
          <div class="flex items-center gap-4">
            <a href="/prueba/contacto" class="hidden md:inline-flex btn-huvytas text-xs uppercase tracking-wider px-5 py-2.5 items-center justify-center shadow-sm" title="Formulario ejecutivo de contacto">
              <span>Contacto</span>
            </a>

            <button onclick="toggleMobileNav()" class="mobile-burger md:hidden p-2 flex items-center justify-center focus:outline-none transition-colors" aria-label="Abrir menú">
              <svg id="burgerIcon" class="w-7 h-7 transition-transform duration-500 ease-out" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round">
                <line x1="4" y1="6.5" x2="20" y2="6.5" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17.5" x2="20" y2="17.5" />
              </svg>
            </button>
          </div>

        </div>

        <!-- Menú desplegable Móvil (conserva su tamaño original text-base) -->
        <div id="mobileMenu" class="md:hidden absolute top-20 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-border-tech px-6 py-6 flex flex-col items-start gap-4 shadow-xl">
          <a href="/prueba/brands" onclick="toggleMobileNav()" class="text-base font-semibold text-ink-black hover:text-accent-green transition-colors">Brands</a>
          <a href="/prueba/channels" onclick="toggleMobileNav()" class="text-base font-semibold text-ink-black hover:text-accent-green transition-colors">Channels</a>
          <a href="/prueba/about" onclick="toggleMobileNav()" class="text-base font-semibold text-ink-black hover:text-accent-green transition-colors">About</a>
          
          <a href="/prueba/contacto" onclick="toggleMobileNav()" class="btn-huvytas text-base font-semibold px-5 py-2 mt-2 inline-flex items-center justify-center shadow-sm w-fit">
            <span>Contacto</span>
          </a>
        </div>
      </header>
    `;
    
    initNavbarLogic();
  }
});

function initNavbarLogic() {
  const navbar = document.getElementById('mainNavbar');
  const heroSection = document.getElementById('heroSection');

  function checkNavbarScroll() {
    if (heroSection) {
      const heroThreshold = heroSection.offsetHeight - 80;
      if (window.scrollY > heroThreshold) {
        navbar.classList.remove('nav-transparent');
        navbar.classList.add('nav-scrolled');
      } else {
        navbar.classList.remove('nav-scrolled');
        navbar.classList.add('nav-transparent');
      }
    } else {
      navbar.classList.remove('nav-transparent');
      navbar.classList.add('nav-scrolled');
    }
  }

  window.addEventListener('scroll', checkNavbarScroll);
  checkNavbarScroll();
}

window.toggleMobileNav = function() {
  const menu = document.getElementById('mobileMenu');
  const icon = document.getElementById('burgerIcon');
  if (menu && icon) {
    menu.classList.toggle('menu-active');
    icon.classList.toggle('rotate-90');
  }
};
