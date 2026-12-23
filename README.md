# Advocate website (matched to the Readdy design)

A static website. No installation or build step: open `index.html` in a browser.

## Files

- `content.js`: all the text, photos and contact details. Edit this one.
- `index.html`: page structure. Edit the title and description at the top for Google.
- `style.css`: colours, fonts and layout. The colours are at the very top.
- `main.js`: builds the page from `content.js`.
- `images/`: put your photos here.

## Update the site

1. Open `content.js` in any text editor.
2. Replace everything in `[square brackets]`.
3. Copy photos into `images/` and set paths such as `image: "images/award.jpg"`.
   Save photos at about 1600 px wide or less so that pages load quickly.
4. Delete any item that does not apply. An empty list `[]` hides its section.

## Contact form

With only an email address set, the form opens the visitor's email app with the
message filled in. To receive messages directly, create a form with a service
such as Formspree and put its address in `formEndpoint`.

## Publish free

- Netlify Drop: drag this folder onto https://app.netlify.com/drop
- GitHub Pages: upload these files to a repository, then turn on Pages in Settings.

If you change the name or city, also update the title and description at the top of `index.html`.
