# Darshi Foods – Restaurant Website

A static, responsive restaurant website for **Darshi Foods** with booking, contact form, WhatsApp ordering, menu search, and optional Formspree integration.

---

## Features

- **Home** – Hero carousel, offers, menu preview, about, book-a-table form, testimonials
- **Menu** – Filterable menu (All, Burger, Pizza, Pasta, Fries) with prices in ₹
- **About** – Short intro and “We Are Darshi Foods”
- **Book Table** – Form that submits to Formspree (configurable); thank-you message on success
- **Contact** – Contact form (Formspree) plus address, phone, email
- **Order Online** – Header “Order Online” and cart icon link to WhatsApp with a pre-filled message
- **Add to cart** – Each menu item has an “add to cart” link that opens WhatsApp with the item name
- **Search** – Header search toggles an input and filters menu items by name/description (client-side)
- **User icon** – Links to Contact page
- **Opening hours** – Footer shows “Open now” / “Closed” based on time (configurable in `js/config.js`)
- **Newsletter** – Footer signup form (Formspree)
- **Social links** – Footer links to Facebook, Twitter, LinkedIn, Instagram, Pinterest (replace with your URLs)
- **SEO** – Unique meta description and Open Graph tags per page
- **Currency** – Menu prices in ₹ (Indian Rupee)

---

## Setup

### 1. Formspree (Booking, Contact, Newsletter)

1. Go to [formspree.io](https://formspree.io) and create a free account.
2. Create three forms (e.g. “Darshi Booking”, “Darshi Contact”, “Darshi Newsletter”).
3. Copy each form ID (e.g. `xjvnqnyq` from `https://formspree.io/f/xjvnqnyq`).
4. Open **`js/config.js`** and set:
   - `formspreeBooking` – table booking form ID  
   - `formspreeContact` – contact form ID  
   - `formspreeNewsletter` – newsletter form ID  

Until these are set, forms will not submit. You can leave the placeholders; the thank-you message will only show after a successful submit.

### 2. WhatsApp

- In **`js/config.js`** set `whatsappNumber` to your number: country code + number, no spaces (e.g. `919876543210`).
- “Order Online” and “Add to cart” links will use this number.

### 3. Google Map

- In **`js/config.js`** set `mapLat` and `mapLng` to your restaurant’s coordinates.
- Default is Delhi (28.6139, 77.2090). For production, use your own [Google Maps API key](https://developers.google.com/maps/documentation/javascript/get-api-key) in the script tag that loads the Maps API (in `book.html`, `contact.html`, and any other page that shows the map).

### 4. Contact details and address

- Replace placeholder text in the footer and contact page:
  - “Visit our restaurant — add your address here” → your real address (replace the placeholder **123, Food Street, Your City, State - 110001** used site-wide)
  - Phone: `+91 98765 43210` → your number (and keep `js/config.js` in sync for WhatsApp)
  - Email: `info@darshifoods.com` → your email

### 5. Social links

- In each page’s footer, replace the `href` of the Facebook, Twitter, LinkedIn, Instagram, and Pinterest links with your profile URLs (or remove the ones you don’t use).

### 6. Opening hours for “Open now”

- In **`js/config.js`** set `openHour` and `closeHour` (24-hour format). Example: 10:00–22:00 is `openHour: 10`, `closeHour: 22`.

---

## File structure

```
Darshi Foods/
├── index.html      # Home
├── menu.html       # Menu
├── about.html      # About
├── book.html       # Book Table
├── contact.html    # Contact
├── js/
│   ├── config.js   # Site config (Formspree IDs, WhatsApp, map, hours)
│   ├── custom.js   # Forms, search, open/closed, WhatsApp links, Isotope, Owl
│   ├── jquery-3.4.1.min.js
│   └── bootstrap.js
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── ...
├── images/         # Favicon, hero, menu images, etc.
└── README.md
```

---

## Running locally

- Open **`index.html`** in a browser (double-click or “Open with Live Server” in VS Code).
- Or use any static server, e.g. `npx serve .` from the project root.

**Note:** Formspree and Google Maps work over HTTPS. For local file (file://), form submit may be blocked by the browser; use a local server or deploy to see forms and map correctly.

---

## Checking that features work

| Feature              | How to check |
|----------------------|--------------|
| Book A Table         | Fill form on Home or Book page → Submit → see “Thanks! We'll confirm…” (after setting Formspree ID). |
| Order Online         | Click “Order Online” in header → WhatsApp opens with pre-filled message. |
| Add to cart          | Click cart icon on a menu item → WhatsApp opens with that item name. |
| Search               | Click search icon in header → type in box → menu items filter by name/description. |
| User icon            | Click user icon → Contact page opens. |
| Contact form         | Open Contact → fill form → Submit → see success message (after setting Formspree ID). |
| Newsletter           | Enter email in footer → Subscribe → see message (after setting Formspree ID). |
| Open / Closed badge | Footer “Opening hours”: badge shows “Open now” or “Closed” based on time (see config). |
| Map                  | Book or Contact page: map centers on coordinates in `js/config.js`. |

---

## Customization

- **Currency:** All menu prices use ₹. To change, search for `₹` in `index.html` and `menu.html` and replace with your symbol.
- **Pages:** Add or remove pages and update the navigation in each HTML file.
- **Forms:** Form fields and Formspree setup are in the HTML and `custom.js`; adjust names/labels as needed.

---

## License and credits

- Template structure and assets: adapt as needed for your project.
- Darshi Foods branding and content: replace with your own.
- Formspree: [formspree.io](https://formspree.io)  
- Bootstrap, jQuery, Owl Carousel, Isotope, Nice Select: see their respective licenses.

© Darshi Foods. All Rights Reserved.
=======
# Darshi-foods
>>>>>>> c3204b8d69822d0d2b544fe49374260dd08de5ec
