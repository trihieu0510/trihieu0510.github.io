# Tri Hieu Nguyen

My personal website, built as a CD shelf. Each case on the shelf is a section: pick one and
the disc goes into the player.

**Live:** https://trihieu0510.github.io/

## How it is built

Plain HTML, CSS and JavaScript, with no build step and no frameworks.

- `index.html` is the page.
- `style.css` holds the layout and the four text sizes used across the site.
- `script.js` holds the content of every section (the `DISCS` list at the top), the pixel-art
  shelf and player drawn on a canvas, the animations, the generated music and the guestbook.
- `covers/` and `wave.png` are the images, converted to greyscale.
- `guestbook.sql` sets up the guestbook table in Supabase.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```
