# Iron & Oak Barbers | Barbershop Template

A ready-to-use static website template by **Cunning Tech Group**.

This product is built with plain **HTML, CSS, and JavaScript**. No build tools, frameworks, or paid plugins are required.

## What makes this layout unique

- Dark masculine barbershop style with a bold poster-style hero.
- Service board layout instead of normal cards.
- Category filtering for cuts, beards, and combo services.
- Barber profile cards and proof/review section.
- Uses strong typography, hard edges, gold accents, ticker text, and a shop menu-board structure.

## Folder Structure

```text
barbershop-template-distinct/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   └── images/
│       ├── hero.svg
│       ├── gallery-1.svg
│       ├── gallery-2.svg
│       ├── gallery-3.svg
│       ├── gallery-4.svg
│       ├── gallery-5.svg
│       └── gallery-6.svg
├── README.md
└── LICENSE.txt
```

## How to Use This Template

1. Unzip the folder.
2. Open `index.html` in your browser to preview the website.
3. Open the folder in VS Code or another code editor.
4. Replace the demo business name, text, prices, services, and contact details.
5. Replace the placeholder SVG images inside `assets/images/` with your own photos.
6. Upload the finished files to your web host or GitHub Pages.

## How to Update Text

Most content is inside `index.html`.

Look for headings, paragraphs, service names, prices, and form labels. You can edit them directly.

Example:

```html
<h1>Your new headline goes here</h1>
<p>Your new paragraph goes here.</p>
```

## How to Update Colors

Open `css/styles.css` and look at the `:root` section near the top. The main brand colors are stored as CSS variables.

Example:

```css
:root {
  --main-color: #000000;
}
```

Change the color values to match your brand.

## How to Replace Images

The demo images are located in:

```text
assets/images/
```

To replace an image:

1. Add your new image to the `assets/images/` folder.
2. Update the image path in `index.html`.

Example:

```html
<img src="assets/images/your-photo.jpg" alt="Describe the image" />
```

Use clear image names like:

```text
salon-room.jpg
trainer-session.jpg
barber-cut.jpg
```

## How to Connect the Form

The included form is a front-end demo. It does not send real messages by default.

You can connect it using:

- Formspree
- Netlify Forms
- Getform
- Basin
- Calendly
- Square Appointments
- GlossGenius
- Vagaro
- Trainerize
- A custom backend

If you do not want a form, replace the form button with a direct booking link.

Example:

```html
<a href="https://your-booking-link.com" class="btn">Book Now</a>
```

## GitHub Pages Preview Instructions

1. Create a new GitHub repository.
2. Upload all template files into the repository.
3. Go to **Settings** → **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/root` folder.
6. Save and wait for GitHub to generate the preview link.

## Gumroad Upload Tips

For Gumroad, upload the `.zip` file as your product file.

Recommended product description structure:

- Template name
- Who it is for
- What files are included
- Features
- How buyers can customize it
- License note

## Editing Help for Buyers

This template is beginner-friendly. Buyers only need basic text editing to change most of the site.

For advanced changes, edit:

- `index.html` for page structure
- `css/styles.css` for design
- `js/main.js` for interactivity

## License

See `LICENSE.txt` for usage terms.
