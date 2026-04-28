const routes = ['/', '/menu', '/gallery', '/visit'];

const menuCategories = [
  {
    name: 'Starters',
    headline: 'Start with crunch, heat, and something to share.',
    items: [
      ['Empanadas', 'Deep-fried pastry stuffed with beef, cheese, or chicken.', '$3.99'],
      ['Chicharron Sampler', 'Chicken and pork chicharrones with tostones, pickles, and onions.', '$16.99'],
      ['Alitas de Pollo', 'Chicken wings with celery, carrot, and BBQ, mild, or Buffalo sauce.', '$7.99'],
    ],
  },
  {
    name: 'Seafood',
    headline: 'Citrus, garlic butter, yellow rice, and coastal comfort.',
    items: [
      ['Paella', 'Scallops, shrimp, langostino, mussels, calamari, vegetables, and yellow rice.', '$21.99'],
      ['Camarones al Ajillo', 'Jumbo shrimp in garlic butter with parsley and two sides.', '$19.99'],
      ['Filete de Tilapia', 'Grilled or fried herbed tilapia fillet with two sides.', '$16.99'],
    ],
  },
  {
    name: 'Meats',
    headline: 'Generous plates with slow stew, grill marks, and comfort sides.',
    items: [
      ['Churrasco', 'Churrasco steak topped with house chimichurri sauce.', '$19.99'],
      ['Rabo Guisado', 'Oxtail stewed with mixed vegetables.', '$23.99'],
      ['Mar y Tierra', 'Ribeye steak and jumbo shrimp with two sides.', '$24.99'],
    ],
  },
  {
    name: 'Sandwiches',
    headline: 'Familiar comfort with a Latin-Caribbean wink.',
    items: [
      ['El Cubano', 'Ham, roast pork, Swiss cheese, dill pickles, mustard, and mayo.', '$11.99'],
      ['Pollo a la Parrilla', 'Chicken breast, mozzarella, tomato, romaine lettuce, and mayo.', '$8.99'],
      ['Bacon Cheeseburger', 'Classic cheeseburger with crispy bacon.', '$8.99'],
    ],
  },
  {
    name: 'Sides',
    headline: 'The sides are part of the story.',
    items: [
      ['Mofongo', 'Mashed twice-fried plantains.', '$5.25'],
      ['Tostones', 'Fried plantains with crisp edges.', '$3.50'],
      ['Moro', 'Mixed rice and black beans.', 'Side'],
    ],
  },
  {
    name: 'Desserts',
    headline: 'Sweet, creamy, cinnamon-dusted closers.',
    items: [
      ['Tres Leches', 'Spongy cake soaked with a sweet milk sauce.', '$5.99'],
      ['Flan', 'Sweet egg custard with caramel topping.', '$5.99'],
      ['Arroz con Leche', 'Caribbean rice pudding with cinnamon.', '$5.99'],
    ],
  },
  {
    name: 'Drinks',
    headline: 'A small bar menu with tropical pitch power.',
    items: [
      ['Mojito de Parcha', 'Passion fruit mojito.', '$8.50'],
      ['Mojito de Coco', 'Coconut mojito.', '$8.50'],
      ['Pina Colada', 'Creamy tropical classic.', '$8.50'],
    ],
  },
];

const galleryImages = [
  [
    'https://cdn2.usarestaurants.info/assets/uploads/102aec80470f9532c92d335b2359d749_-united-states-virginia-stafford-county-griffis-widewater-stafford-fusion-caribbean-american-grill-540-699-2182htm.jpg',
    'Grilled fish with rice, salad, peppers, and sauce on a white plate',
    'Grilled seafood, rice, citrus, and house sauce',
  ],
  [
    'https://cdn2.usarestaurants.info/assets/uploads/a2781ead5068dce495986c2ffc3102bc_-united-states-virginia-stafford-county-griffis-widewater-stafford-fusion-caribbean-american-grill-540-699-2182htm.jpg',
    'Whole fried fish with plantains, onions, cucumber, tomatoes, and lemon',
    'Whole fish with plantains and fresh salad',
  ],
  [
    'https://cdn2.usarestaurants.info/assets/uploads/194ce5a91c437f90b61ab16da159cc3b_-united-states-virginia-stafford-county-griffis-widewater-stafford-fusion-caribbean-american-grill-540-699-2182htm.jpg',
    'Stewed beef with rice, beans, peas, peppers, and salad',
    'Stewed meat, beans, rice, and bright vegetables',
  ],
  [
    'https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?auto=format&fit=crop&w=1200&q=80',
    'Empanadas with dipping sauce on a dark plate',
    'Crisp starters built for sharing',
  ],
  [
    'https://images.unsplash.com/photo-1611250188496-e966043a0629?auto=format&fit=crop&w=1200&q=80',
    'Bright tropical cocktail with citrus',
    'Mojitos, mango, coconut, and passion fruit',
  ],
  [
    'https://images.unsplash.com/photo-1625938145744-e3805153999a?auto=format&fit=crop&w=1200&q=80',
    'Rice and beans with grilled meat and herbs',
    'Comfort plates with island seasoning',
  ],
];

const routeViews = document.querySelectorAll('[data-route]');
const routeLinks = document.querySelectorAll('[data-route-link]');
const tabs = document.querySelector('.tabs');
const menuLabel = document.querySelector('#menu-category-label');
const menuHeadline = document.querySelector('#menu-category-headline');
const menuList = document.querySelector('#menu-list');
const gallery = document.querySelector('#gallery');
const lightbox = document.querySelector('#lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('p');
const closeLightbox = lightbox.querySelector('.lightbox-close');

function getRoute() {
  const route = window.location.hash.replace('#', '') || '/';
  return routes.includes(route) ? route : '/';
}

function setRoute() {
  const activeRoute = getRoute();
  routeViews.forEach((view) => view.classList.toggle('active', view.dataset.route === activeRoute));
  routeLinks.forEach((link) => link.classList.toggle('active', link.dataset.routeLink === activeRoute));
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function renderMenu(activeIndex = 0) {
  const activeCategory = menuCategories[activeIndex];

  tabs.innerHTML = menuCategories
    .map(
      (category, index) =>
        `<button type="button" class="${index === activeIndex ? 'active' : ''}" data-menu-index="${index}">${category.name}</button>`,
    )
    .join('');

  menuLabel.textContent = activeCategory.name;
  menuHeadline.textContent = activeCategory.headline;
  menuList.innerHTML = activeCategory.items
    .map(
      ([name, description, price]) => `
        <article class="menu-item">
          <div>
            <h3>${name}</h3>
            <p>${description}</p>
          </div>
          <strong>${price}</strong>
        </article>
      `,
    )
    .join('');
}

function renderGallery() {
  gallery.innerHTML = galleryImages
    .map(
      ([src, alt, caption], index) => `
        <button class="gallery-tile tile-${(index % 3) + 1}" type="button" data-gallery-index="${index}">
          <img src="${src}" alt="${alt}" />
          <span>${caption}</span>
        </button>
      `,
    )
    .join('');
}

tabs.addEventListener('click', (event) => {
  const button = event.target.closest('[data-menu-index]');
  if (!button) return;
  renderMenu(Number(button.dataset.menuIndex));
});

gallery.addEventListener('click', (event) => {
  const button = event.target.closest('[data-gallery-index]');
  if (!button) return;
  const [src, alt, caption] = galleryImages[Number(button.dataset.galleryIndex)];
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightboxCaption.textContent = caption;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
});

function hideLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

closeLightbox.addEventListener('click', hideLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) hideLightbox();
});
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') hideLightbox();
});
window.addEventListener('hashchange', setRoute);

renderMenu();
renderGallery();
setRoute();
