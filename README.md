# Ahmad Hassan — portfolio website

```
website/
├── index.html              the page
├── robots.txt              lets search engines in
├── sitemap.xml             page list for search engines
├── CNAME                   the custom domain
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

## Hosting

Served by GitHub Pages at https://ahmad.eposwala.com/ (branch `main`, folder `/ (root)`).

- DNS: `CNAME` record `ahmad` → `designer-haxxan.github.io`. Leave the `@` and `www` records as they are.
- The `CNAME` file in this repository holds the custom domain. Keep it.
- In **Settings → Pages**, tick **Enforce HTTPS** once the certificate is ready.
- For search ranking: add the site to Google Search Console, submit `sitemap.xml`, and link to it from LinkedIn and GitHub.

## Updating

- New CV: replace `assets/cv/Ahmad_Hassan_CV.pdf` (keep the same name).
- New video or post: add one line in `assets/js/data.js`.
- Experience, skills and projects are written directly in `index.html`.
