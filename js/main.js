/* ═══════════════════════════════════════════════════════════
   TAIANA GASTELUMENDI — Main JS
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Inicializar Lucide Icons ──────────────────────────────
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ── Referencias DOM ────────────────────────────────────────
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navMenu');
  const navLinks  = navMenu.querySelectorAll('a');
  const fadeEls   = document.querySelectorAll('.fade-in');

  // ── Datos de servicios para el modal ───────────────────────
  const WPP_BASE = 'https://wa.me/59898469429?text=Hola%2C%20quisiera%20consultar%20sobre%3A%20';

  const SERVICIOS = {
    compraventas: {
      title: 'Compraventas de Inmuebles',
      icon: 'home',
      desc: `
        <p>Gestionamos todo el proceso de compraventa de inmuebles, desde el estudio de títulos
        hasta la escritura final. Verificamos antecedentes dominiales, cancelamos gravámenes existentes,
        coordinamos con bancos e instituciones financieras y garantizamos la correcta transmisión
        del dominio con plena seguridad jurídica.</p>
        <p>Ofrecemos asesoramiento integral tanto a compradores como a vendedores, asegurándonos
        de que cada transacción se realice de forma transparente, legal y sin inconvenientes.
        Nuestra experiencia de más de 40 años en el mercado inmobiliario de Cerro Largo es tu
        mejor garantía.</p>
      `
    },
    alquileres: {
      title: 'Alquileres y Arrendamientos',
      icon: 'key',
      desc: `
        <p>Redactamos y certificamos contratos de arrendamiento urbanos y rurales adaptados a
        la normativa vigente en Uruguay. Asesoramos a propietarios e inquilinos sobre sus derechos
        y obligaciones, tramitamos renovaciones, rescisiones anticipadas y, en caso de ser necesario,
        iniciamos los procesos de desalojo.</p>
        <p>Garantizamos que cada contrato contemple todas las cláusulas necesarias para proteger
        a ambas partes y evitar conflictos futuros. Nuestro servicio incluye el depósito y
        registro del contrato ante los organismos competentes.</p>
      `
    },
    hipotecas: {
      title: 'Hipotecas y Créditos',
      icon: 'landmark',
      desc: `
        <p>Asistimos en la constitución y cancelación de hipotecas sobre inmuebles, tanto para
        garantizar préstamos bancarios como privados. Verificamos la capacidad jurídica del bien,
        la inexistencia de gravámenes previos y coordinamos con las entidades financieras para
        garantizar la inscripción correcta en el Registro de la Propiedad.</p>
        <p>También tramitamos la escritura de cancelación hipotecaria una vez saldada la deuda,
        asegurándonos de que el inmueble quede libre de toda carga y en perfectas condiciones
        para futuras operaciones.</p>
      `
    },
    tasaciones: {
      title: 'Tasaciones',
      icon: 'bar-chart-2',
      desc: `
        <p>Realizamos tasaciones profesionales de propiedades urbanas y rurales para operaciones
        de compraventa, garantías bancarias, sucesiones, divisiones o cualquier trámite que
        requiera conocer el valor real del inmueble en el mercado actual.</p>
        <p>Contamos con amplio conocimiento del mercado inmobiliario de Melo y el Departamento
        de Cerro Largo, lo que nos permite entregar valuaciones precisas, fundamentadas y con
        plena validez jurídica. Más de 40 años de experiencia respaldan cada tasación que realizamos.</p>
      `
    },
    intermediacion: {
      title: 'Intermediación Inmobiliaria',
      icon: 'handshake',
      desc: `
        <p>Como operadores inmobiliarios habilitados, ofrecemos un servicio completo de
        intermediación en la compra, venta y arrendamiento de propiedades en Melo y
        Cerro Largo. Conocemos el mercado local en profundidad y trabajamos para lograr
        el mejor acuerdo posible para todas las partes, con transparencia y seguridad jurídica.</p>
        <p>Gestionamos la publicación de propiedades, coordinamos visitas, asesoramos en
        negociaciones y acompañamos el proceso desde el primer contacto hasta la firma de
        la escritura. También contamos con un catálogo de propiedades disponibles para
        quienes buscan comprar o arrendar en la zona.</p>
      `
    },
    poderes: {
      title: 'Poderes Notariales',
      icon: 'pen-line',
      desc: `
        <p>Redactamos y autenticamos poderes notariales generales, especiales y de administración
        para representar a personas físicas y jurídicas ante organismos públicos y privados,
        tanto dentro de Uruguay como en el exterior.</p>
        <p>Atendemos casos de poderes para uso en el extranjero, incluyendo el apostillado
        de documentos según el Convenio de La Haya. También tramitamos poderes de administración
        para la gestión de bienes inmuebles, empresas y trámites específicos ante el BPS,
        DGI, intendencias y otros organismos estatales.</p>
      `
    },
    sucesiones: {
      title: 'Sucesiones y Herencias',
      icon: 'users',
      desc: `
        <p>Asesoramos y tramitamos la totalidad del proceso sucesorio: apertura de la sucesión,
        inventario de bienes, declaratoria de herederos, liquidación del haber sucesorio,
        partición y distribución de bienes e inscripción registral de las adjudicaciones.</p>
        <p>Acompañamos a las familias en cada etapa con compromiso y profesionalismo,
        garantizando una distribución justa y legalmente correcta del patrimonio del causante.
        Contamos con amplia experiencia en sucesiones de bienes inmuebles, vehículos,
        cuentas bancarias y empresas en Uruguay.</p>
      `
    },
    actas: {
      title: 'Actas Notariales',
      icon: 'file-text',
      desc: `
        <p>Labramos actas notariales para documentar y certificar hechos, declaraciones,
        entregas de documentos, estados de bienes o cualquier situación que requiera
        constancia fehaciente ante terceros o en procesos judiciales.</p>
        <p>Las actas notariales tienen plena validez jurídica y son instrumentos insustituibles
        en disputas legales, negociaciones contractuales y trámites administrativos. Podemos
        constituir actas de constatación, de notoriedad, de protocolización de documentos
        y de cualquier hecho que requiera ser documentado con fe pública.</p>
      `
    },
    testamentos: {
      title: 'Testamentos',
      icon: 'file-check',
      desc: `
        <p>Asesoramos en la planificación y redacción de testamentos abiertos y cerrados,
        garantizando que sus disposiciones de última voluntad sean claras, válidas y cumplan
        todos los requisitos establecidos por el Código Civil uruguayo.</p>
        <p>La planificación testamentaria permite proteger a su familia, destinar bienes a
        personas o instituciones de su elección y disponer de su patrimonio de manera ordenada.
        Le orientamos sobre la legítima hereditaria, los legados y las formas de estructurar
        su herencia para minimizar conflictos futuros.</p>
      `
    },
    divorcios: {
      title: 'Divorcios',
      icon: 'gavel',
      desc: `
        <p>Tramitamos divorcios por mutuo acuerdo y contencioso, asesorando a nuestros
        clientes sobre la disolución del vínculo matrimonial, la liquidación de la sociedad
        conyugal y las consecuencias patrimoniales derivadas de la separación.</p>
        <p>Buscamos siempre la solución más ágil y amigable posible, priorizando el bienestar
        de todas las partes y, en especial, de los hijos menores de edad cuando los hubiere.
        También gestionamos acuerdos de régimen de visitas, tenencia y obligaciones patrimoniales
        entre los cónyuges.</p>
      `
    },
    pensiones: {
      title: 'Pensiones Alimenticias',
      icon: 'heart',
      desc: `
        <p>Asesoramos y representamos a nuestros clientes en la fijación, modificación y
        ejecución de pensiones alimenticias para menores de edad, adultos mayores y personas
        en situación de vulnerabilidad económica.</p>
        <p>Tramitamos acuerdos judiciales y extrajudiciales, velando siempre por el
        cumplimiento de las obligaciones alimentarias conforme a la normativa uruguaya vigente.
        En caso de incumplimiento, iniciamos las acciones legales pertinentes para garantizar
        el cobro efectivo de la pensión establecida.</p>
      `
    },
    certificaciones: {
      title: 'Certificaciones y Autenticaciones',
      icon: 'badge-check',
      desc: `
        <p>Realizamos certificaciones de firmas, copias certificadas de documentos,
        autenticaciones de fotocopias y legalizaciones con plena validez legal ante organismos
        públicos y privados en todo el territorio nacional.</p>
        <p>También tramitamos apostillas bajo el Convenio de La Haya para documentos con
        destino al exterior, así como la legalización consular cuando el país de destino
        no es parte del citado convenio. Nuestro servicio garantiza que sus documentos
        sean reconocidos y aceptados en cualquier trámite nacional o internacional.</p>
      `
    }
  };

  // ──────────────────────────────────────────────────────────
  // 1. NAVBAR — sticky scroll effect
  // ──────────────────────────────────────────────────────────
  function handleNavbarScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // ──────────────────────────────────────────────────────────
  // 2. MOBILE MENU — hamburger toggle
  // ──────────────────────────────────────────────────────────
  function openMenu() {
    hamburger.classList.add('open');
    navMenu.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    hamburger.classList.contains('open') ? closeMenu() : openMenu();
  });

  navLinks.forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('click', (e) => {
    if (
      navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeMenu();
    }
  });

  // ──────────────────────────────────────────────────────────
  // 3. SMOOTH SCROLL — navegación interna
  // ──────────────────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ──────────────────────────────────────────────────────────
  // 4. MODAL DE SERVICIOS
  // ──────────────────────────────────────────────────────────
  const modalOverlay  = document.getElementById('modalOverlay');
  const modal         = document.getElementById('modal');
  const modalClose    = document.getElementById('modalClose');
  const modalIconWrap = document.getElementById('modalIconWrap');
  const modalTitle    = document.getElementById('modalTitle');
  const modalBody     = document.getElementById('modalBody');
  const modalCta      = document.getElementById('modalCta');

  let lastFocusedCard = null;

  function openModal(serviceId) {
    const s = SERVICIOS[serviceId];
    if (!s) return;

    // Populate modal content
    modalIconWrap.innerHTML = '<i data-lucide="' + s.icon + '"></i>';
    modalTitle.textContent = s.title;
    modalBody.innerHTML = s.desc;
    modalCta.href = WPP_BASE + encodeURIComponent(s.title);

    // Re-render Lucide icons inside modal
    if (typeof lucide !== 'undefined') {
      lucide.createIcons({ nodes: [modalIconWrap] });
    }

    // Show overlay
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Scroll modal content to top
    modal.scrollTop = 0;

    // Focus management
    requestAnimationFrame(() => {
      modalClose.focus();
    });
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (lastFocusedCard) {
      lastFocusedCard.focus();
    }
  }

  // Open on service card click or Enter/Space
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', () => {
      lastFocusedCard = card;
      openModal(card.dataset.service);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        lastFocusedCard = card;
        openModal(card.dataset.service);
      }
    });
  });

  // Close on X button, overlay click, or Escape key
  modalClose.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  // Focus trap inside modal
  modal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusable = modal.querySelectorAll(
      'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // ──────────────────────────────────────────────────────────
  // 5. FADE-IN — Intersection Observer
  // ──────────────────────────────────────────────────────────
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  fadeEls.forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.05}s`;
    observer.observe(el);
  });

});
