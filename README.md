# Francesco Corcione — Portfolio

Personal portfolio of Francesco Corcione, Junior Software Engineer and M.Sc. graduate in Computer Science (Software Engineering track) from the University of Salerno.

**Live site:** https://fra-02.github.io/

The portfolio presents professional experience, selected projects, research, technical skills, education and contact information in Italian and English.

## Local development

No build step, dependencies or framework are required.

Open `index.html` in a browser, or serve the project locally:

```sh
python -m http.server 8000
```

Then open http://localhost:8000.

## Structure

```
index.html
assets/
  css/style.css
  js/main.js
  images/profile.png
  images/favicon.ico
  docs/cv-francesco-corcione.pdf
robots.txt
sitemap.xml
```

The current implementation uses semantic HTML, responsive CSS, and vanilla JavaScript for language and theme preferences. GitHub Pages serves the static files directly from the repository.

## Updating the site

- Update project and profile text in `index.html`, keeping the Italian text and `data-en` translations in sync.
- Maintain styling and layout in `assets/css/style.css`.
- Keep the CV filename unchanged when replacing it.
- Publish thesis repository links only once the repositories are public and ready to share.
- Original photographs and editing previews are intentionally excluded from version control.

## Credits and license

This portfolio was originally based on [minimalist](https://github.com/imgios/minimalist), by Giosuè Sulipano, and has since been redesigned. See [LICENSE](LICENSE) for the original MIT attribution.

Portfolio content, personal photography and CV belong to Francesco Corcione.
