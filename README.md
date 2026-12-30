<img src="./docs/banner.svg" alt="The word MARS, filled with moving fashion photos from the store" width="100%" />

# MARS Clothing Brand

A responsive online-store front end for men's and women's fashion, built with **plain HTML, CSS and JavaScript**: no framework and no build step.

> **Note:** this is a front-end project. The cart is saved in the browser with `localStorage`. There is no server, database, real login or payment: the checkout button shows a "coming soon" message.

---

## Features

- **Men's and women's collections:** 8 products each (`men.html`, `women.html`), plus featured products and sale banners on the home page.
- **Shopping cart** (`script.js`, `cart.html`): add products from the product cards, change quantities, remove items and see the total. A badge on the bag icon shows the number of items, and the cart is still there after closing the page.
- **Product pages** (`sproduct.html`, `wsproduct.html`): one sample page for men and one for women, with a photo gallery you switch by clicking, and an "Add to Cart" button that uses the chosen size and quantity.
- **Sign-up form checks** (`checker.js`): name, 11-digit phone number, password length and matching passwords are checked in the browser.
- **About and contact pages:** the contact page has a Google map and a message form layout.
- **Responsive layout:** a menu button and adjusted layouts for tablets and phones, with short CSS entrance animations.

---

## Files

```text
MARS-CLOTHING-BRAND/
├── docs/banner.svg     # Animated SVG banner (CSS keyframes)
├── img/                # Product photos, banners, about and feature images
├── index.html          # Home page
├── men.html            # Men's collection
├── women.html          # Women's collection
├── sproduct.html       # Men's product page
├── wsproduct.html      # Women's product page
├── cart.html           # Shopping cart
├── about.html          # About the brand
├── contact.html        # Contact details, map and form
├── signin.html         # Sign-in page (front end only)
├── createNEW.html      # Create-account page (front end only)
├── style.css           # Main styles
├── script.js           # Mobile menu and cart
└── checker.js          # Account form checks
```

---

## Run it

```bash
git clone https://github.com/MohameedAlaa/MARS-CLOTHING-BRAND.git
cd MARS-CLOTHING-BRAND
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). Opening `index.html` directly in a browser works too.

---

## Built with

| Part | Used |
| --- | --- |
| **Pages and styling** | HTML5, CSS3 (custom properties, media queries, keyframes), `Outfit` from Google Fonts |
| **Behaviour** | Vanilla JavaScript and `localStorage` |
| **Icons** | Font Awesome 5 |

---

## License

MIT License
