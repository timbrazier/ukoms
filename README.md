# UKOMS website

A static site: plain HTML, CSS and JavaScript, with no build step and no dependencies.

- `index.html`, `our-services.html`, `contact-us.html`, `404.html`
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

The form is currently removed from every page. To put it back, copy the "Work with us" section from
`git show 1e00c92:index.html` (also in `our-services.html` and `contact-us.html` at that commit).
The script and styles for it are still in place.

Messages go to info@ukoms.co.uk through [FormSubmit](https://formsubmit.co), a free service with no account.
The first message sent from the site triggers an activation email to that address. Someone must click the link
in it before messages are delivered. To change the address, edit `CONTACT_EMAIL` in `assets/js/main.js` and the
form `action` in each HTML file.

## Hidden pages

About us and Steve Davies's profile are hidden for now. To bring the files back:

```bash
git checkout 0371907 -- about-us.html steve-davies.html
```

Those copies have the current address, and About us has no contact form. Update their copyright year, then add the About us link back to the
menu on each page, and the "Meet the team" button to the home page.

## Editing

The header and footer are repeated in every HTML file, so change the address or copyright line in all of them.
The address also appears in the body of `contact-us.html`.
