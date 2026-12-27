# Lab website

Live at https://wang5056.github.io/jues-lab/ . Plain HTML, no build step: edit a file, commit to `main`, and the site updates in about a minute.

| File | What it is |
|---|---|
| `index.html` | the home page |
| `publications.html` | the full list of papers |
| `style.css` | all type, color and spacing (the main colors are at the top) |
| `site.js` | the Play and Pause buttons of the films |
| `assets/img`, `assets/video`, `assets/icons`, `assets/fonts` | pictures, films, icons, the typeface |

The site as it was before 27 December 2026 is kept in the branch `old-site-2026-12-27`.

## Common edits

- **News.** In `index.html`, find `To add news`. Copy one `<li>` line, put it first, change the date and the text. Keep six to eight items.
- **A paper.** In `publications.html`, copy one `<li>` under its year. Put your name in `<b>`. Link the DOI.
- **A person.** In `index.html`, find `<div class="person">`. Copy the whole block for each new member. Portraits are 4:5, about 780 x 970 px.
- **A project.** Copy one `<article class="project">` block. Pictures are 3:2, at least 1000 px wide.
- **The opening film.** Replace `assets/video/robot.mp4` (wide) and `robot-phone.mp4` (square, for phones), and their first frames, `robot.jpg` and `robot-phone.jpg`. The first frame is what visitors see before the film starts, and all they see if they have switched motion off. 1920 px wide, no sound, under 4 MB.
- **The name and the logo.** The logo is two files in `assets/logo/`: `spider.svg` (the mark) and `spider-lab.svg` (the lettering). The browser tab uses `assets/icons/favicon.svg`. The name as text is in the page titles, the footer and the "Join" text: search all files for `SPiDER`.

## Where the pictures come from

- Tank and walking films: postdoctoral work with the Kramer-Bottiglio group, Yale and Princeton. The credits must stay.
- Striped sheet (PARMS): Movie S6 of the paper in Science Advances (2023).
- The cube: drawn from the point cloud published with the SMNet paper (Advanced Intelligent Systems, 2025), https://github.com/wang5056/SMNet . A cube of clay, molded by hand and 3D-scanned; red is pushed out, blue is pushed in.
- Cells: figure 6b of the paper in IEEE Transactions on Biomedical Engineering (2024). Origami actuator: from the paper in IEEE Transactions on Robotics (2023).
- Typeface: Libre Franklin, SIL Open Font License.
