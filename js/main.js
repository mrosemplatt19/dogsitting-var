/* ==========================================================================
   Dogsitting · interactions (sans dépendance, ~3 Ko)
   1. En-tête compact au défilement
   2. Menu mobile accessible
   3. Visionneuse de galerie (dialog natif)
   4. Formulaire de contact → message prérempli (aucun serveur)
   ========================================================================== */

(() => {
  'use strict';

  /* 1. En-tête ---------------------------------------------------------- */
  const header = document.querySelector('[data-header]');
  if (header) {
    const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 2. Menu mobile ------------------------------------------------------ */
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');
  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('.sr-only').textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
      nav.classList.toggle('is-open', open);
    };

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false);
    });
  }

  /* 3. Galerie ---------------------------------------------------------- */
  const lightbox = document.querySelector('[data-lightbox]');
  if (lightbox && typeof lightbox.showModal === 'function') {
    const image = lightbox.querySelector('[data-lightbox-img]');
    const close = lightbox.querySelector('[data-lightbox-close]');
    let opener = null;

    document.querySelectorAll('.shot').forEach((button) => {
      button.addEventListener('click', () => {
        opener = button;
        image.src = button.dataset.full;
        image.alt = button.dataset.alt || '';
        lightbox.showModal();
        close.focus();
      });
    });

    const closeBox = () => {
      lightbox.close();
      if (opener) opener.focus();
    };
    close.addEventListener('click', closeBox);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeBox(); // clic sur le fond
    });
    lightbox.addEventListener('close', () => { image.src = ''; });
  } else {
    // Pas de <dialog> : on ouvre l'image dans un nouvel onglet
    document.querySelectorAll('.shot').forEach((button) => {
      button.addEventListener('click', () => window.open(button.dataset.full, '_blank', 'noopener'));
    });
  }

  /* 4. Formulaire de contact ------------------------------------------- */
  const form = document.getElementById('form-contact');
  if (form) {
    const status = form.querySelector('[data-form-status]');
    // Adresse cible : modifiable ici ou via data-mailto sur le <form>
    const target = form.dataset.mailto || 'contact@exemple.fr';

    const say = (message, isError = false) => {
      if (!status) return;
      status.textContent = message;
      status.classList.toggle('is-error', isError);
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const data = new FormData(form);
      const nom = String(data.get('nom') || '').trim();
      const email = String(data.get('email') || '').trim();
      const tel = String(data.get('tel') || '').trim();
      const chien = String(data.get('chien') || '').trim();
      const dates = String(data.get('dates') || '').trim();
      const message = String(data.get('message') || '').trim();

      if (!nom || !email) {
        say('Merci de renseigner au moins votre nom et votre e-mail.', true);
        (!nom ? form.elements.nom : form.elements.email).focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        say('Cet e-mail ne semble pas valide.', true);
        form.elements.email.focus();
        return;
      }

      const lignes = [
        `Nom : ${nom}`,
        `E-mail : ${email}`,
        tel && `Téléphone : ${tel}`,
        chien && `Chien : ${chien}`,
        dates && `Dates / besoin : ${dates}`,
        '',
        message && `Message :\n${message}`,
      ].filter(Boolean);

      const sujet = `Demande de rencontre — ${nom}`;
      const lien = `mailto:${target}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(lignes.join('\n'))}`;

      say('Votre messagerie va s’ouvrir avec le message prérempli.');
      window.location.href = lien;
    });
  }

  /* 5. Année du pied de page ------------------------------------------- */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
