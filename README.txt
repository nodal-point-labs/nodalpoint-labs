NodalPoint Labs website
=======================

A plain HTML/CSS/JavaScript site. No build step and nothing to install.

Files
-----
index.html       Home page
founders.html    Studio: Founders   (hidden until you switch the studio on)
partners.html    Studio: Partners
advisers.html    Studio: Advisers
clients.html     Studio: Clients
favicon.svg      Browser tab icon

Preview
-------
Double-click index.html to open it in your browser.
(Fonts load from Google Fonts, so you need an internet connection for the
intended typefaces.)

Publish
-------
Upload the whole folder to any static host, for example:
- Netlify: drag the folder onto app.netlify.com/drop
- Vercel, Cloudflare Pages, GitHub Pages, or your own web hosting

Add your booking link later
---------------------------
Open index.html in a text editor, search for MEETING_URL, and paste your
Calendly or Notion Calendar link between the quotes:

  const MEETING_URL = 'https://calendly.com/your-name/intro';

Until then, the "Set up a meeting" buttons scroll to the contact section.

Show the studio section later
-----------------------------
The studio section (Founders, Partners, Advisers, Clients) is built but
hidden. To show it, open index.html in a text editor, search for
SHOW_STUDIO, and change false to true:

  const SHOW_STUDIO = true;

That shows the section on the home page and the "Studio" links in the
menu and footer. The four studio pages hold placeholders in
[square brackets] for you to replace.

Notes
-----
- The "Let's talk" form is a preview: it shows a confirmation but sends
  nothing. Connect it to a form service (e.g. Formspree, Netlify Forms) or
  your own backend before launch.
- The footer contact icons are placeholders: link them to your real
  email, phone and social profiles before launch.
- Light/dark mode is remembered for each visitor.
