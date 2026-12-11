/* ==========================================================================
   CATÁLOGO FA — Configuración, variantes, carrito y WhatsApp
   ========================================================================== */

const CONFIG = {
  whatsappNumber: '541169215257',
  generalWhatsappMessage:
    '¡Hola! Estoy visitando CATÁLOGO FA y me gustaría hacer una consulta sobre los productos.',
  cartStorageKey: 'catalogo_fa_cart_v1',
};

/**
 * CATÁLOGO DE PRODUCTOS CON COLORES, TALLES Y FOTOS POR VARIANTE
 */
const CATALOG_CATEGORIES = [
  {
    id: 'calleras',
    title: 'Calleras',
    badgeLabel: 'Calleras',
    products: [
      {
        id: 'new-lona-strong',
        name: 'New Lona Strong',
        priceValue: 40000,
        price: '$40.000',
        image: 'assets/img/new-lona-strong.jpg',
        imageAlt: 'Calleras New Lona Strong - CATÁLOGO FA',
        whatsappSubject: 'las Calleras New Lona Strong',
        sizes: ['S', 'M'],
      },
      {
        id: 'kevlon',
        name: 'Kevlon (Kevlar + Hypalon)',
        priceValue: 55000,
        price: '$55.000',
        image: 'assets/img/kevlon.jpg',
        imageAlt: 'Calleras Kevlon (Kevlar + Hypalon) - CATÁLOGO FA',
        whatsappSubject: 'las Calleras Kevlon (Kevlar + Hypalon)',
        colors: [
          { name: 'Negro', swatch: '#141416', image: 'assets/img/kevlon.jpg' },
          { name: 'Amarillo', swatch: '#EAB308', image: 'assets/img/variants/kevlon-amarillo.webp' },
          { name: 'Fucsia', swatch: '#EC4899', image: 'assets/img/variants/kevlon-fucsia.webp' },
          { name: 'Verde', swatch: '#22C55E', image: 'assets/img/variants/kevlon-verde.webp' },
        ],
        sizes: ['S', 'M'],
      },
    ],
  },
  {
    id: 'munequeras',
    title: 'Muñequeras',
    badgeLabel: 'Muñequeras',
    products: [
      {
        id: 'munequeras-elasticas',
        name: 'Muñequeras Elásticas',
        priceValue: 16000,
        price: '$16.000',
        image: 'assets/img/variants/munequeras-elasticas-rojo.webp',
        imageAlt: 'Muñequeras Elásticas - CATÁLOGO FA',
        whatsappSubject: 'las Muñequeras Elásticas',
        colors: [
          { name: 'Rojo', swatch: '#DC2626', image: 'assets/img/variants/munequeras-elasticas-rojo.webp' },
          { name: 'Negro con rayas blancas', swatch: 'linear-gradient(135deg, #111 50%, #FFF 50%)', image: 'assets/img/variants/munequeras-elasticas-negro-con-rayas-blancas.webp' },
          { name: 'Negro', swatch: '#141416', image: 'assets/img/variants/munequeras-elasticas-negro.webp' },
          { name: 'Blanco', swatch: '#F3F4F6', image: 'assets/img/variants/munequeras-elasticas-blanco.webp' },
        ],
        sizes: ['S', 'M'],
      },
      {
        id: 'munequeras-toalla-15cm',
        name: 'Muñequeras de Toalla – 15 cm',
        priceValue: 14000,
        price: '$14.000',
        image: 'assets/img/variants/munequeras-toalla-negro.webp',
        imageAlt: 'Muñequeras de Toalla – 15 cm - CATÁLOGO FA',
        whatsappSubject: 'las Muñequeras de Toalla – 15 cm',
        colors: [
          { name: 'Negro', swatch: '#141416', image: 'assets/img/variants/munequeras-toalla-negro.webp' },
          { name: 'Fucsia', swatch: '#EC4899', image: 'assets/img/variants/munequeras-toalla-fucsia.webp' },
          { name: 'Verde Militar', swatch: '#4D5D3B', image: 'assets/img/variants/munequeras-toalla-verde-militar-verde.webp' },
          { name: 'Naranja / Amarillo', swatch: 'linear-gradient(135deg, #F97316 50%, #EAB308 50%)', image: 'assets/img/variants/munequeras-toalla-naranja-amarillo.webp' },
          { name: 'Violeta', swatch: '#8B5CF6', image: 'assets/img/variants/munequeras-toalla-violeta.webp' },
          { name: 'Camuflado Verde', swatch: '#3F4E36', image: 'assets/img/variants/munequeras-toalla-camuflado-verde.webp' },
        ],
      },
    ],
  },
  {
    id: 'accesorios',
    title: 'Accesorios Deportivos',
    badgeLabel: 'Accesorios Deportivos',
    products: [
      {
        id: 'manga-deportiva',
        name: 'Manga Deportiva',
        priceValue: 10000,
        price: '$10.000',
        image: 'assets/img/manga-deportiva.jpg',
        imageAlt: 'Manga Deportiva - CATÁLOGO FA',
        whatsappSubject: 'la Manga Deportiva',
        sizes: ['Chico (22 cm)', 'Grande (26 cm)'],
      },
      {
        id: 'cinturon-lumbar-alto',
        name: 'Cinturón Lumbar Alto',
        priceValue: 40000,
        price: '$40.000',
        image: 'assets/img/variants/cinturon-lumbar-alto-negro.webp',
        imageAlt: 'Cinturón Lumbar Alto - CATÁLOGO FA',
        whatsappSubject: 'el Cinturón Lumbar Alto',
        colors: [
          { name: 'Negro', swatch: '#141416', image: 'assets/img/variants/cinturon-lumbar-alto-negro.webp' },
          { name: 'Verde militar', swatch: '#4D5D3B', image: 'assets/img/variants/cinturon-lumbar-alto-verde-militar.webp' },
          { name: 'Camuflado Azul', swatch: '#1E3A8A', image: 'assets/img/variants/cinturon-lumbar-alto-camuflado-azul.webp' },
          { name: 'Camuflado Verde', swatch: '#3F4E36', image: 'assets/img/variants/cinturon-lumbar-alto-camuflado-verde.webp' },
          { name: 'Fucsia', swatch: '#EC4899', image: 'assets/img/variants/cinturon-lumbar-alto-fucsia.webp' },
          { name: 'Violeta', swatch: '#8B5CF6', image: 'assets/img/variants/cinturon-lumbar-alto-violeta.webp' },
          { name: 'Negro glitter', swatch: '#27272A', image: 'assets/img/variants/cinturon-lumbar-alto-negro-glitter.webp' },
          { name: 'Dorado glitter', swatch: '#D97706', image: 'assets/img/variants/cinturon-lumbar-alto-dorado-glitter.webp' },
          { name: 'Rosa glitter', swatch: '#F472B6', image: 'assets/img/variants/cinturon-lumbar-alto-rosa-glitter.webp' },
          { name: 'Holográfico', swatch: 'linear-gradient(135deg, #38BDF8, #C084FC, #F472B6)', image: 'assets/img/variants/cinturon-lumbar-alto-holografico.webp' },
          { name: 'Pride', swatch: 'linear-gradient(135deg, #EF4444, #EAB308, #22C55E, #3B82F6)', image: 'assets/img/variants/cinturon-lumbar-alto-pride.webp' },
          { name: 'Unicornio', swatch: 'linear-gradient(135deg, #A78BFA, #F9A8D4, #67E8F9)', image: 'assets/img/variants/cinturon-lumbar-alto-unicornio.webp' },
        ],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
      },
      {
        id: 'soga-de-aluminio',
        name: 'Soga Speed Rope Metalizada',
        priceValue: 30000,
        price: '$30.000',
        image: 'assets/img/soga-speed-rope.jpg',
        imageAlt: 'Soga Speed Rope Metalizada - CATÁLOGO FA',
        whatsappSubject: 'la Soga Speed Rope Metalizada',
      },
      {
        id: 'rodilleras-smart-ar',
        name: 'Rodilleras Smart Ar',
        priceValue: 65000,
        price: '$65.000',
        image: 'assets/img/rodilleras-smart-ar.jpg',
        imageAlt: 'Rodilleras Smart Ar - CATÁLOGO FA',
        whatsappSubject: 'las Rodilleras Smart Ar',
      },
    ],
  },
];

const WHATSAPP_ICON_PATH =
  'M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.14.11-1.84-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.37 2.45 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.58.35.08.13.08.74-.16 1.42z';

/* Estado del carrito */
let cart = loadCart();

function loadCart() {
  try {
    const raw = localStorage.getItem(CONFIG.cartStorageKey);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CONFIG.cartStorageKey, JSON.stringify(cart));
  } catch {
    // Ignorar si localStorage no está disponible
  }
}

function formatPrice(amount) {
  return '$' + Number(amount).toLocaleString('es-AR');
}

function buildWhatsAppUrl(message) {
  const cleanNumber = String(CONFIG.whatsappNumber).replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

function buildProductMessage(product, selectedColor, selectedSize) {
  const details = [];
  if (selectedColor) details.push(`color ${selectedColor}`);
  if (selectedSize) details.push(`talle ${selectedSize}`);
  const detailText = details.length ? ` (${details.join(', ')})` : '';
  return `¡Hola! Estoy interesado/a en comprar ${product.whatsappSubject}${detailText} de ${product.price}. ¿Tienen stock disponible?`;
}

function createWhatsAppIcon() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('icon-wa');

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('fill', 'currentColor');
  path.setAttribute('d', WHATSAPP_ICON_PATH);

  svg.appendChild(path);
  return svg;
}

/* ==========================================================================
   Renderizado de tarjetas con selector de Color y Talle
   ========================================================================== */

function createProductCard(product, categoryLabel) {
  const hasColors = Array.isArray(product.colors) && product.colors.length > 0;
  const hasSizes = Array.isArray(product.sizes) && product.sizes.length > 0;

  let selectedColor = hasColors ? product.colors[0].name : null;
  let selectedImage = hasColors ? product.colors[0].image : product.image;
  let selectedSize = hasSizes ? product.sizes[0] : null;

  const card = document.createElement('article');
  card.className = 'product-card';

  const media = document.createElement('div');
  media.className = 'product-media';

  const img = document.createElement('img');
  img.className = 'product-image';
  img.src = selectedImage;
  img.alt = product.imageAlt;
  img.decoding = 'async';
  media.appendChild(img);

  const body = document.createElement('div');
  body.className = 'product-body';

  const info = document.createElement('div');
  info.className = 'product-info';

  const catTag = document.createElement('span');
  catTag.className = 'product-category-label';
  catTag.textContent = categoryLabel;

  const nameEl = document.createElement('h3');
  nameEl.className = 'product-name';
  nameEl.textContent = product.name;

  const priceEl = document.createElement('p');
  priceEl.className = 'product-price';
  priceEl.textContent = product.price;

  info.append(catTag, nameEl, priceEl);

  const waBtn = document.createElement('a');
  waBtn.className = 'btn btn-whatsapp-card';
  waBtn.href = buildWhatsAppUrl(buildProductMessage(product, selectedColor, selectedSize));
  waBtn.target = '_blank';
  waBtn.rel = 'noopener noreferrer';
  waBtn.setAttribute('aria-label', `Consultar por WhatsApp sobre ${product.name}`);
  waBtn.appendChild(createWhatsAppIcon());
  waBtn.appendChild(document.createTextNode('Consultar directo por WhatsApp'));

  function syncDirectWhatsAppLink() {
    waBtn.href = buildWhatsAppUrl(buildProductMessage(product, selectedColor, selectedSize));
  }

  /* Selectores de variantes */
  const variantsWrap = document.createElement('div');
  variantsWrap.className = 'product-variants';

  if (hasColors) {
    const colorGroup = document.createElement('div');
    colorGroup.className = 'variant-group';

    const colorLabel = document.createElement('span');
    colorLabel.className = 'variant-label';
    colorLabel.innerHTML = 'Color: ';
    const colorValueEl = document.createElement('strong');
    colorValueEl.textContent = selectedColor;
    colorLabel.appendChild(colorValueEl);

    const colorOptions = document.createElement('div');
    colorOptions.className = 'variant-options';

    product.colors.forEach((colorObj, idx) => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'variant-pill' + (idx === 0 ? ' is-active' : '');

      const dot = document.createElement('span');
      dot.className = 'color-dot';
      dot.style.background = colorObj.swatch;

      pill.append(dot, document.createTextNode(colorObj.name));

      pill.addEventListener('click', () => {
        selectedColor = colorObj.name;
        selectedImage = colorObj.image || product.image;
        img.src = selectedImage;
        img.alt = `${product.name} (${selectedColor}) - CATÁLOGO FA`;
        colorValueEl.textContent = selectedColor;

        colorOptions.querySelectorAll('.variant-pill').forEach((el) => el.classList.remove('is-active'));
        pill.classList.add('is-active');
        syncDirectWhatsAppLink();
      });

      colorOptions.appendChild(pill);
    });

    colorGroup.append(colorLabel, colorOptions);
    variantsWrap.appendChild(colorGroup);
  }

  if (hasSizes) {
    const sizeGroup = document.createElement('div');
    sizeGroup.className = 'variant-group';

    const sizeLabel = document.createElement('span');
    sizeLabel.className = 'variant-label';
    sizeLabel.innerHTML = 'Talle: ';
    const sizeValueEl = document.createElement('strong');
    sizeValueEl.textContent = selectedSize;
    sizeLabel.appendChild(sizeValueEl);

    const sizeOptions = document.createElement('div');
    sizeOptions.className = 'variant-options';

    product.sizes.forEach((sizeName, idx) => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'variant-pill' + (idx === 0 ? ' is-active' : '');
      pill.textContent = sizeName;

      pill.addEventListener('click', () => {
        selectedSize = sizeName;
        sizeValueEl.textContent = selectedSize;

        sizeOptions.querySelectorAll('.variant-pill').forEach((el) => el.classList.remove('is-active'));
        pill.classList.add('is-active');
        syncDirectWhatsAppLink();
      });

      sizeOptions.appendChild(pill);
    });

    sizeGroup.append(sizeLabel, sizeOptions);
    variantsWrap.appendChild(sizeGroup);
  }

  const actions = document.createElement('div');
  actions.className = 'product-actions';

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'btn btn-add-cart';
  addBtn.textContent = 'Agregar al pedido';

  addBtn.addEventListener('click', () => {
    addToCart({
      id: product.id,
      name: product.name,
      priceValue: product.priceValue,
      color: selectedColor,
      size: selectedSize,
      image: selectedImage,
    });

    addBtn.classList.add('is-added');
    addBtn.textContent = '¡Agregado al pedido!';
    setTimeout(() => {
      addBtn.classList.remove('is-added');
      addBtn.textContent = 'Agregar al pedido';
    }, 1100);
  });

  actions.append(addBtn, waBtn);
  body.append(info);
  if (hasColors || hasSizes) {
    body.append(variantsWrap);
  }
  body.append(actions);
  card.append(media, body);

  return card;
}

function renderCatalog() {
  const container = document.getElementById('catalog-container');
  if (!container) return;

  const fragment = document.createDocumentFragment();

  CATALOG_CATEGORIES.forEach((category, index) => {
    const section = document.createElement('section');
    section.className = 'category-section';
    section.id = category.id;
    section.setAttribute('aria-labelledby', `heading-${category.id}`);

    const header = document.createElement('div');
    header.className = 'category-header';

    const titleGroup = document.createElement('div');
    titleGroup.className = 'category-title-group';

    const sectionTag = document.createElement('span');
    sectionTag.className = 'category-tag';
    sectionTag.textContent = `${String(index + 1).padStart(2, '0')} / ${category.title}`;

    const heading = document.createElement('h2');
    heading.className = 'category-title';
    heading.id = `heading-${category.id}`;
    heading.textContent = category.title;

    const purpleBar = document.createElement('span');
    purpleBar.className = 'category-purple-bar';
    purpleBar.setAttribute('aria-hidden', 'true');

    titleGroup.append(sectionTag, heading, purpleBar);

    const count = document.createElement('span');
    count.className = 'category-count';
    count.textContent = `${category.products.length} productos`;

    header.append(titleGroup, count);

    const grid = document.createElement('div');
    grid.className = 'product-grid';

    category.products.forEach((product) => {
      grid.appendChild(createProductCard(product, category.badgeLabel));
    });

    section.append(header, grid);
    fragment.appendChild(section);
  });

  container.appendChild(fragment);
}

/* ==========================================================================
   Lógica del Carrito / Pedido Acumulado
   ========================================================================== */

function getCartItemKey(item) {
  return `${item.id}__${item.color || ''}__${item.size || ''}`;
}

function addToCart(newItem) {
  const key = getCartItemKey(newItem);
  const existing = cart.find((item) => getCartItemKey(item) === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...newItem, qty: 1 });
  }
  saveCart();
  renderCart();
}

function updateCartQty(key, delta) {
  const idx = cart.findIndex((item) => getCartItemKey(item) === key);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
  renderCart();
}

function removeFromCart(key) {
  cart = cart.filter((item) => getCartItemKey(item) !== key);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function buildCartWhatsAppMessage() {
  const lines = ['¡Hola! Quiero hacer el siguiente pedido en *CATÁLOGO FA*:', ''];
  let total = 0;

  cart.forEach((item, index) => {
    const subtotal = item.priceValue * item.qty;
    total += subtotal;

    const meta = [];
    if (item.color) meta.push(`Color: ${item.color}`);
    if (item.size) meta.push(`Talle: ${item.size}`);
    const metaStr = meta.length ? ` [${meta.join(' | ')}]` : '';

    lines.push(`${index + 1}. *${item.name}*${metaStr} x${item.qty} — ${formatPrice(subtotal)}`);
  });

  lines.push('');
  lines.push(`*TOTAL ESTIMADO: ${formatPrice(total)}*`);
  lines.push('¿Me confirman stock disponible para coordinar?');

  return lines.join('\n');
}

function renderCart() {
  const badge = document.getElementById('cart-badge');
  const itemsEl = document.getElementById('cart-items');
  const footerEl = document.getElementById('cart-footer');
  const totalEl = document.getElementById('cart-total');
  const waCheckoutBtn = document.getElementById('cart-whatsapp-btn');

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  if (badge) {
    badge.textContent = String(totalQty);
  }

  if (!itemsEl || !footerEl || !totalEl || !waCheckoutBtn) return;

  itemsEl.innerHTML = '';

  if (cart.length === 0) {
    footerEl.hidden = true;
    const empty = document.createElement('div');
    empty.className = 'cart-empty';
    empty.innerHTML =
      '<p class="cart-empty-title">Tu pedido está vacío</p><p>Elegí color, talle y tocá "Agregar al pedido" en los productos que quieras consultar.</p>';
    itemsEl.appendChild(empty);
    return;
  }

  footerEl.hidden = false;
  let totalAmount = 0;

  cart.forEach((item) => {
    const key = getCartItemKey(item);
    const subtotal = item.priceValue * item.qty;
    totalAmount += subtotal;

    const row = document.createElement('div');
    row.className = 'cart-item';

    const thumb = document.createElement('img');
    thumb.className = 'cart-item-img';
    thumb.src = item.image;
    thumb.alt = item.name;

    const info = document.createElement('div');
    info.className = 'cart-item-info';

    const title = document.createElement('div');
    title.className = 'cart-item-name';
    title.textContent = item.name;

    const metaParts = [];
    if (item.color) metaParts.push(`Color: ${item.color}`);
    if (item.size) metaParts.push(`Talle: ${item.size}`);
    const meta = document.createElement('div');
    meta.className = 'cart-item-meta';
    meta.textContent = metaParts.join(' · ') || 'Estándar';

    const bottom = document.createElement('div');
    bottom.className = 'cart-item-bottom';

    const stepper = document.createElement('div');
    stepper.className = 'qty-stepper';

    const minusBtn = document.createElement('button');
    minusBtn.type = 'button';
    minusBtn.className = 'qty-btn';
    minusBtn.textContent = '−';
    minusBtn.setAttribute('aria-label', `Quitar una unidad de ${item.name}`);
    minusBtn.addEventListener('click', () => updateCartQty(key, -1));

    const qtyVal = document.createElement('span');
    qtyVal.className = 'qty-value';
    qtyVal.textContent = String(item.qty);

    const plusBtn = document.createElement('button');
    plusBtn.type = 'button';
    plusBtn.className = 'qty-btn';
    plusBtn.textContent = '+';
    plusBtn.setAttribute('aria-label', `Sumar una unidad de ${item.name}`);
    plusBtn.addEventListener('click', () => updateCartQty(key, 1));

    stepper.append(minusBtn, qtyVal, plusBtn);

    const priceEl = document.createElement('span');
    priceEl.className = 'cart-item-price';
    priceEl.textContent = formatPrice(subtotal);

    bottom.append(stepper, priceEl);
    info.append(title, meta, bottom);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'cart-item-remove';
    removeBtn.textContent = 'Quitar';
    removeBtn.addEventListener('click', () => removeFromCart(key));

    row.append(thumb, info, removeBtn);
    itemsEl.appendChild(row);
  });

  totalEl.textContent = formatPrice(totalAmount);
  waCheckoutBtn.href = buildWhatsAppUrl(buildCartWhatsAppMessage());
}

function initCartDrawer() {
  const openBtn = document.getElementById('open-cart-btn');
  const closeBtn = document.getElementById('close-cart-btn');
  const clearBtn = document.getElementById('clear-cart-btn');
  const backdrop = document.getElementById('cart-backdrop');
  const drawer = document.getElementById('cart-drawer');

  if (!openBtn || !closeBtn || !backdrop || !drawer) return;

  function openCart() {
    drawer.hidden = false;
    backdrop.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    drawer.hidden = true;
    backdrop.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  openBtn.addEventListener('click', openCart);
  closeBtn.addEventListener('click', closeCart);
  backdrop.addEventListener('click', closeCart);
  if (clearBtn) {
    clearBtn.addEventListener('click', clearCart);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) {
      closeCart();
    }
  });
}

function initGlobalLinks() {
  const generalWaUrl = buildWhatsAppUrl(CONFIG.generalWhatsappMessage);
  document.querySelectorAll('[data-whatsapp-general]').forEach((el) => {
    el.href = generalWaUrl;
  });

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderCatalog();
  renderCart();
  initCartDrawer();
  initGlobalLinks();
});
