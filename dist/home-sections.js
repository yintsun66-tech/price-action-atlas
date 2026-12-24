/* The home page holds a dozen reference sections. Each one starts closed, showing its title and one paragraph, and
   opens when the reader asks for it, follows a link into it, or a script scrolls to something inside it.
   Without JavaScript everything stays open. */
(() => {
  'use strict';
  const ids = ['translation', 'community', 'schools', 'probabilities', 'media', 'books', 'map', 'plan', 'mentors', 'discovery', 'library', 'lab'];
  const sections = ids.map(id => document.getElementById(id)).filter(section => section?.querySelector(':scope > .section-head'));
  const closed = section => section.classList.contains('home-collapsed');
  function set(section, open) {
    section.classList.toggle('home-collapsed', !open);
    const button = section.querySelector(':scope > .home-section-toggle');
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? '收合這一區 ↑' : '展開這一區 ↓';
  }
  for (const section of sections) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn secondary home-section-toggle';
    const heading = section.querySelector(':scope > .section-head h2');
    if (heading && !heading.id) heading.id = section.id + '-heading';
    if (heading) button.setAttribute('aria-describedby', heading.id);
    button.addEventListener('click', () => {
      const open = closed(section);
      set(section, open);
      if (!open) section.scrollIntoView({block:'start'});
    });
    section.querySelector(':scope > .section-head').after(button);
    set(section, false);
  }
  /* `#community-card-id` belongs to the community section even before its card exists. */
  function owner(hash) {
    const id = decodeURIComponent(hash.replace(/^#/, ''));
    if (!id) return null;
    const target = document.getElementById(id);
    return sections.find(section => section === target || (target && section.contains(target)))
      || sections.find(section => id.startsWith(section.id + '-')) || null;
  }
  function openFor(hash) {
    const section = owner(hash);
    if (section && closed(section)) set(section, true);
  }
  openFor(location.hash);
  window.addEventListener('hashchange', () => openFor(location.hash));
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href^="#"]');
    if (link) openFor(link.getAttribute('href'));
  }, true);
  const scroll = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (...options) {
    const section = sections.find(item => item !== this && item.contains(this));
    if (section && closed(section)) set(section, true);
    return scroll.apply(this, options);
  };
  let reopened = [];
  window.addEventListener('beforeprint', () => { reopened = sections.filter(closed); reopened.forEach(section => set(section, true)); });
  window.addEventListener('afterprint', () => { reopened.forEach(section => set(section, false)); reopened = []; });
  globalThis.AtlasHomeSections = Object.freeze({ids:sections.map(section => section.id), open:id => { const section = sections.find(item => item.id === id); if (section) set(section, true); }, closed:id => closed(sections.find(item => item.id === id))});
})();
