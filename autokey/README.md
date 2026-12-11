# AUTOKEY — Automotive Key Solutions

Premium bilingual (Arabic RTL / English LTR) website for AUTOKEY, a mobile
automotive locksmith service based in Salé, Morocco (covering Rabat, Temara
and surrounding areas).

## Structure
    index.html        Homepage
    services.html     7 key services, detailed
    brands.html       Vehicle brands + vehicle search
    equipment.html    Equipment & technology gallery
    about.html        About AUTOKEY
    areas.html        Service areas + Google Maps
    faq.html          Accordion FAQ
    contact.html      Contact form (WhatsApp) + map
    css/style.css     Full design system (black / gold / navy)
    js/i18n.js        All AR / EN translations
    js/data.js        Vehicle database + reviews (EDIT ME)
    js/main.js        App logic + PHONE CONFIG (EDIT ME)
    assets/img/       Photography

## BEFORE PUBLISHING — 3 things to edit

1. PHONE / WHATSAPP  -> js/main.js, top of file:
       const AK_CONFIG = {
         phoneDisplay: "+212 6 XX XX XX XX",
         phoneTel: "+2126XXXXXXXX",
         whatsapp: "2126XXXXXXXX"
       };
   Every call button, WhatsApp button and the contact form use this.

2. REVIEWS -> js/data.js: the 3 entries with `sample: true` are PLACEHOLDERS.
   Replace them with real customer reviews (and remove the sample flag),
   or delete them until you have real feedback.

3. DOMAIN -> sitemap.xml & robots.txt: replace `www.autokey.ma` with your domain.
   Replace the Google Maps embed location if needed (areas.html, contact.html).

## Deploy on GitHub Pages
    git init
    git add .
    git commit -m "AUTOKEY website"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
    git push -u origin main
Then: GitHub repo -> Settings -> Pages -> Source: main / root.
Site goes live at https://YOUR_USERNAME.github.io/YOUR_REPO/

## Deploy on classic hosting (cPanel)
Upload all files to public_html (or a subfolder) via File Manager / FTP.
No build step, no database, no backend required — the contact form
opens WhatsApp with the message pre-filled.
