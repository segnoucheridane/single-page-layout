# Single Page Layout

A clean, responsive single-page website layout built with pure HTML, CSS, and JavaScript. No frameworks, no dependencies, no internet connection required — just open the index.html file in a browser and it works.



## Live Preview

Open `index.html` directly in any browser. No server or build step needed.

---

## What is included

`index.html`
`style.css`
`script.js`

The index.htls has four sections that you scroll through:

| Section | What it contains |
|---------|-----------------|
| **Hero** | Full-screen intro with headline and two buttons |
| **About** | Two-column layout — text on the left, image on the right |
| **Services** | Three-column card grid |
| **Contact** | Centered call-to-action with an email link |

Plus a fixed navbar at the top and a footer at the bottom.

---

## Features

- **Fixed navbar** — stays at the top as you scroll; gets a shadow when the page scrolls down
- **Active nav link** — the correct link highlights automatically as you scroll through sections
- **Hamburger menu** — on small screens the nav links collapse into a mobile dropdown
- **Smooth scroll** — clicking any nav link scrolls smoothly to that section
- **Fully responsive** — works on desktop, tablet, and mobile
- **Offline ready** — uses system fonts, no Google Fonts or CDN links

---


## How to customise

### Change the colors
Open `style.css` and find the `:root` block 

```css
:root {
  --color-bg:        #f9f8f5;   /* page background */
  --color-white:     #ffffff;   /* card / nav background */
  --color-border:    #e5e2db;   /* lines and outlines */
  --color-text:      #1a1917;   /* main text */
  --color-text-soft: #7a776f;   /* secondary text */
  --color-accent:    #c2410c;   /* buttons and highlights */
}
```

Change `--color-accent` to any color you like. That one change updates every button, highlight, and active link on the page.

### Change the content
In `index.html`

### Add a real image
Find this div in the About section:

```
<!-- Replace this div with a real <img src="..." alt="..."> -->
<div class="image-placeholder">Your image here</div>
```

Replace it with:

```html
<img src="your-photo.jpg" alt="Description of your photo" />
```

### Change the page title
Find this line near the top of the file:

```
<title>Single Page Layout</title>
```

Replace `Single Page Layout` with your actual page title.

---

## Browser support

Works in all modern browsers: Chrome, Firefox, Safari, Edge.
No JavaScript frameworks or polyfills required.

---


