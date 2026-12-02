# Bayt El Kitab — Front-End MVP

A responsive, three-page bookstore MVP for Bayt El Kitab in Alexandria, built with vanilla HTML5, CSS3 and ES6 JavaScript.

## Pages
- `index.html` — home page and shop story.
- `catalogue.html` — searchable/filterable catalogue of all 40 supplied books.
- `order.html` — selected items, estimated total and validated order request form.

## Project structure
```text
bayt-el-kitab-mvp/
├── assets/books.json
├── css/style.css
├── js/app.js
├── js/data.js
├── index.html
├── catalogue.html
├── order.html
└── README.md
```

## Run locally
Open `index.html` in a modern browser. No build step, package installation, backend, or network request is required. The inventory is embedded in `js/data.js` so the catalogue works when opened directly from disk; `assets/books.json` is retained as the supplied source dataset.

## Functionality
- Catalogue data is rendered dynamically from an embedded JavaScript array.
- Search matches book title and author; category filtering is also available.
- `CartItem` stores title, quantity and price (EGP); the cart is persisted in browser local storage.
- Out-of-stock books remain visible and cannot be added to an order.
- The order form checks the required full name and delivery address and uses the exact client-provided validation alert and success message.

## Notes
This is a front-end-only MVP. Submitting the form displays the client-provided confirmation locally; it does not transmit customer information to the shop. No payment processing is implemented.

## Git workflow suggestion
Create a repository, commit the scaffold, commit the data/catalogue feature, then commit the order flow and documentation. Push a feature branch and open a pull request into `main`. The commits and pull request must be created in your own GitHub account; this local ZIP does not create a remote repository.
