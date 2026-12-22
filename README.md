# UKOMS website

A static site: plain HTML, CSS and JavaScript, with no build step and no dependencies.

- `index.html`, `about-us.html`, `our-services.html`, `contact-us.html`, `steve-davies.html`, `404.html`
- `assets/css/styles.css`: colours, type sizes and spacing are variables at the top
- `assets/js/main.js`: mobile menu, contact form, hero animation
- `assets/fonts/`: Poppins, self-hosted (SIL Open Font License)

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Publish on GitHub Pages

Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`. Every push to `main` then updates the site.
Add the custom domain on the same page.

## Contact form

GitHub Pages cannot send email. Until `FORM_ENDPOINT` at the top of `assets/js/main.js` is set, Send opens
the visitor's own email app, addressed to info@ukoms.co.uk. To have messages delivered directly, create a form
with a service such as Formspree and paste its URL there.

## Editing

The header and footer are repeated in every HTML file, so change the address or copyright line in all six.
The address also appears in the body of `contact-us.html`.
