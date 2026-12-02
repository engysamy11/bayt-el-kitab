'use strict';

class CartItem {
  constructor(title, quantity, price) {
    this.title = title;
    this.quantity = quantity;
    this.price = price;
  }
}

const CART_KEY = 'baytElKitabCart';
const readCart = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
};
const saveCart = cart => localStorage.setItem(CART_KEY, JSON.stringify(cart));
const money = amount => `${amount.toLocaleString('en-EG')} EGP`;

function updateCartCount() {
  const count = readCart().reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  document.querySelectorAll('.cart-count').forEach(node => { node.textContent = String(count); });
}

function addToOrder(book) {
  if (!book.in_stock) return;
  const cart = readCart();
  const existing = cart.find(item => item.title === book.title);
  if (existing) existing.quantity += 1;
  else cart.push(new CartItem(book.title, 1, book.price));
  saveCart(cart);
  updateCartCount();
  const status = document.getElementById('catalogue-status');
  if (status) status.textContent = `${book.title} added to your order.`;
}

function renderCatalogue() {
  const grid = document.getElementById('book-grid');
  if (!grid) return;
  const search = document.getElementById('book-search');
  const category = document.getElementById('category-filter');
  const count = document.getElementById('result-count');
  const render = () => {
    const term = search.value.trim().toLocaleLowerCase();
    const selectedCategory = category.value;
    const matches = BOOKS.filter(book =>
      (selectedCategory === 'all' || book.category === selectedCategory) &&
      `${book.title} ${book.author}`.toLocaleLowerCase().includes(term)
    );
    count.textContent = `${matches.length} ${matches.length === 1 ? 'book' : 'books'} found`;
    grid.replaceChildren();
    if (!matches.length) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = "Sorry, we couldn't find any books matching your search. Please try a different title or author.";
      grid.append(empty);
      return;
    }
    matches.forEach(book => {
      const card = document.createElement('article');
      card.className = 'book-card';
      const cover = document.createElement('div');
      cover.className = 'book-cover';
      cover.setAttribute('aria-hidden', 'true');
      cover.textContent = 'ب';
      const title = document.createElement('h2');
      title.textContent = book.title;
      const author = document.createElement('p');
      author.className = 'author';
      author.textContent = book.author;
      const categoryText = document.createElement('p');
      categoryText.className = 'muted';
      categoryText.textContent = `Category: ${book.category}`;
      const meta = document.createElement('div');
      meta.className = 'book-meta';
      const price = document.createElement('span');
      price.className = 'price';
      price.textContent = money(book.price);
      const stock = document.createElement('span');
      stock.className = book.in_stock ? 'stock' : 'stock out';
      stock.textContent = book.in_stock ? 'In stock' : 'Out of stock';
      meta.append(price, stock);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'button';
      button.textContent = 'Add to Order';
      button.disabled = !book.in_stock;
      button.setAttribute('aria-label', `${book.in_stock ? 'Add' : 'Unavailable'} ${book.title} ${book.in_stock ? 'to order' : ''}`.trim());
      button.addEventListener('click', () => addToOrder(book));
      card.append(cover, title, author, categoryText, meta, button);
      grid.append(card);
    });
  };
  search.addEventListener('input', render);
  category.addEventListener('change', render);
  render();
}

function renderOrder() {
  const list = document.getElementById('order-items');
  if (!list) return;
  const totalNode = document.getElementById('order-total');
  const form = document.getElementById('order-form');
  const success = document.getElementById('success-message');
  const cart = readCart();
  list.replaceChildren();
  if (!cart.length) {
    const empty = document.createElement('p');
    empty.className = 'muted';
    empty.textContent = 'No books selected yet. Browse the catalogue to add books to your order.';
    list.append(empty);
  } else {
    cart.forEach(item => {
      const row = document.createElement('div');
      row.className = 'order-line';
      const details = document.createElement('span');
      details.textContent = item.title;
      const quantity = document.createElement('small');
      quantity.textContent = `Quantity: ${item.quantity}`;
      details.append(quantity);
      const subtotal = document.createElement('strong');
      subtotal.textContent = money(item.price * item.quantity);
      row.append(details, subtotal);
      list.append(row);
    });
  }
  totalNode.textContent = money(cart.reduce((sum, item) => sum + item.price * item.quantity, 0));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('customer-name').value.trim();
    const address = document.getElementById('delivery-address').value.trim();
    if (!name || !address) {
      alert('Please ensure both your Full Name and Delivery Address are provided before submitting your order.');
      return;
    }
    form.hidden = true;
    success.hidden = false;
    success.querySelector('p').textContent = 'Thank you for your order! A member of the Bayt El Kitab team, under the supervision of Tariq El-Sayed, will review your request and contact you shortly to confirm stock and arrange your delivery. We look forward to sharing great books with you!';
    localStorage.removeItem(CART_KEY);
    updateCartCount();
  }, { once: true });
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderCatalogue();
  renderOrder();
});
