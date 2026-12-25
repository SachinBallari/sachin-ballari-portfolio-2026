# Sachin Ballari, portfolio

React and Vite, styled in plain CSS with ChatGPT's published design values (`@openai/apps-sdk-ui`, MIT): greys, radii, type sizes, shadows, easing and icons. The production build prerenders the page to static HTML.

    npm install
    npm run dev      # local development
    npm run build    # dist/, prerendered

- **Text, projects, links, dates:** `src/data/content.js`. A journey item with `show: false` stays off the page.
- **Images:** `public/media/`, exported in several widths and listed in `src/data/media.js`. Films are in `public/media/film/`.
- **Case studies:** standalone HTML files in `public/`. Replace a file under the same name and its link keeps working.
- **Original images** no longer used on the page are kept in `originals/`.

Restore the previous design: commit `7e9fd0b`.
