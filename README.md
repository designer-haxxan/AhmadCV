# Ahmad Hassan — portfolio website

```
website/
├── index.html              the page
├── robots.txt              lets search engines in
├── .nojekyll               tells GitHub Pages to serve files as they are
├── README.md
└── assets/
    ├── css/style.css       design and colours
    ├── js/data.js          EDIT THIS: links, videos, posts, certificates
    ├── js/main.js          links, videos, posts, theme and menu
    ├── js/effects.js       animation, 3D effects and search
    ├── images/             profile.jpg, favicon.svg
    ├── videos/             your own video files (under 100 MB each)
    └── cv/                 the downloadable CV
```

## Put it online with GitHub Pages

1. In the repository: **Settings → Pages**, source "Deploy from a branch", branch `main`, folder `/ (root)`, then Save.
2. Custom subdomain: at the domain provider add one record, type `CNAME`, name = the subdomain (for example `ahmad`),
   value = `designer-haxxan.github.io`. Leave the `@` and `www` records as they are.
3. In **Settings → Pages → Custom domain**, enter the full subdomain and save.
4. When the certificate is ready, tick **Enforce HTTPS**.

## After the domain works (for search ranking)

- Add the canonical and `og:url` tags shown in the comment near the top of `index.html`.
- Add the site in Google Search Console and request indexing.
- Link to the site from your LinkedIn and GitHub profiles.
- Publish regularly; new useful content helps more than meta keywords, which Google ignores.

## Updating

- New CV: replace `assets/cv/Ahmad_Hassan_CV.pdf` (keep the same name).
- New video or post: add one line in `assets/js/data.js`.
- Experience, skills and projects are written directly in `index.html`.
