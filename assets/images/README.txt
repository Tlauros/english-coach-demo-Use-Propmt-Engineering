IMAGES
======
The instructor photo is already here: assets/images/instructor.jpg (1080 x 986).
All pages reference that exact path.

To replace it, drop a new file in this folder with the same name (lowercase).
If its dimensions differ, update width="..." height="..." on the <img> tags in
index.html and about.html, and og:image:width / og:image:height on all 4 pages.

BEFORE LAUNCH (search the whole project for each item)
------------------------------------------------------
[ ] REPLACE_WITH_WHATSAPP_NUMBER   assets/js/main.js (digits only, with country code)
[ ] https://www.example.com/       all .html files, sitemap.xml, robots.txt
[ ] [Instructor Name]              all .html files (includes titles and JSON-LD)
[ ] [Agency Name]                  all .html files (footer)
[ ] [@your_handle] and https://www.instagram.com/   footer of all .html files
[ ] Other [bracketed] text         about.html story and credentials; student
                                   stories on index.html and about.html.
                                   Use only real quotes, with permission,
                                   or delete the section.

CONFIRM WITH THE CLIENT (written as assumptions)
------------------------------------------------
[ ] Second language is Persian (Farsi)
[ ] Lessons are online and private 1-on-1
[ ] The intro call is free, with no obligation
[ ] Syllabus, starting levels and outcomes for each program
[ ] FAQ answers (if edited, edit the JSON-LD in contact.html to match)

DJANGO NOTES
------------
Header and footer are marked with "BEGIN partial / END partial" comments; move
them into templates/partials/. Swap relative asset paths for {% static %} and
page links for {% url %}. main.js finds the active page from the link filename,
so adjust initActiveNav() if your URL names differ.
