# VYRO TEC portfolios

Six plain HTML, CSS and JavaScript websites. No build step, no npm install.

| Folder | Site |
|---|---|
| `magazine/` | Sarani: pages turn like a magazine |
| `mirror/` | Kannadi: wipe the steamed mirror, drag before and after |
| `shade/` | Rathu: pick a lipstick and the whole site changes colour |
| `kavindu/` | Developer portfolio, black and white: portrait with floating cards, pinned skills, project deck |
| `nethmi/` | Developer portfolio, pink: giant name, waves, carousels, paintings |
| `isuru/` | Developer portfolio, dark with gradients: intro, tabs, scroll ring |
| `shared/` | The bride illustration (`face.js`) and the fonts |

`index.html` in the root links to all three.

## Run it on your computer

Open `index.html` in a browser.

## Host it free on GitHub Pages

1. Create a new **public** repository and upload everything in this folder.
2. Open **Settings**, then **Pages**.
3. Under **Branch** choose `main` and `/ (root)`, then **Save**.
4. After a minute or two the site is at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Change it for a client

- **WhatsApp:** set `WHATSAPP` at the top of that site's `script.js`, for example `'94771234567'`. While it is empty, nothing is sent.
- **Text and prices:** in `magazine/script.js`, `mirror/index.html`, and `shade/index.html` with `shade/script.js`.
- **Photos:** replace a `face({...})` call with an `<img src="photo.jpg" alt="...">`. In the mirror site the steamed picture is drawn from an image too, so give it a before and an after photo.
- **Colours:** the `:root` line near the top of `style.css`. Shade colours are in the `S` list in `shade/script.js`.

The names, prices and addresses are samples. Keep the "sample design" line until a real client's details are in.

Fonts are under the SIL Open Font License.
