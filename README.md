# PECUNIA

PECUNIA is a personal finance tracker for Philippine pesos (₱). Log income and expenses, see where your money goes, and save toward goals with ZENO, a lime-green hooded cat who cheers you on.

## Open the website

**[Launch PECUNIA](https://pecunia-ptto.netlify.app/)**

1. Open the link above in your browser.
2. Enter an optional display name and choose **Open demo**, or select **Explore as guest**.
3. Start tracking sample transactions and savings goals with ZENO. Returning visitors can choose **Continue local demo**.

Your demo entries are saved in your browser. If Netlify requests access, the site owner may need to enable public visibility.

## Quick start (local)

1. Clone this repository or download and extract the ZIP.
2. Open `index.html` in a modern browser. All scripts, fonts, and images are bundled with the project.
3. Enter an optional display name or choose **Explore as guest**. Returning visitors can choose **Continue local demo**.

**Public demo:** use sample financial information. The demo opens a shared local profile without authentication. Transactions, savings, and preferences live in the browser’s `localStorage`. Anyone using that browser profile can open them. Clearing site data can erase them.

## Deploy to Netlify

1. Import the PECUNIA Git repository in Netlify.
2. Leave the base directory and build command blank, and set the publish directory to `.`. No environment variables are required. The included `netlify.toml` supplies these build settings and security headers.
3. Deploy and check the welcome screen, a sample transaction, savings, and persistence after refresh.

## Deploy to Vercel

1. Import the PECUNIA repository into Vercel and select the directory containing `index.html`.
2. Choose **Other** as the framework preset. The included `vercel.json` sets the static deployment and security headers. No build command, install command, or environment variables are needed.
3. Deploy and open the preview URL. Confirm the demo opens, transactions and savings persist after reload, and ZENO displays.

This deployment is intended for sample data. The site stores records in each browser on its own origin; existing local-file demo data will not automatically appear on the deployed domain.

## Track your money

- **Home** shows your combined balance, savings progress, spending by category, and recent transactions. Select a chart segment to see the entries behind it.
- **Accounts** lets you manage balances and review activity for each account.
- **Transactions** lets you log cash in and cash out, search and filter entries, and edit or delete records.
- **Savings** lets you set an overall target, create individual goals, and assign contributions to a goal.
- **Settings** lets you edit your profile, switch between Light, Plum, and Violet themes, and choose an accent color.

## Meet ZENO

Drag ZENO to rotate the 3D model. Tap the cat on the dashboard for a reaction and a tip based on your entries. ZENO follows your cursor, naps after 45 seconds of inactivity, and celebrates when you reach a goal.

Each goal gets its own encouragement based on the percentage saved. Your **overall savings target** unlocks outfits. Choose **Dress ZENO** on Home, Savings, or Settings to wear one. Once unlocked, a look stays available even if you raise your target.

| Classic | Specs | Violet hoodie | Crown |
| :---: | :---: | :---: | :---: |
| <img src="assets/classic.png" width="140" alt="ZENO in a lime hood"> | <img src="assets/specs.png" width="140" alt="ZENO wearing round gold glasses"> | <img src="assets/hoodie.png" width="140" alt="ZENO in a violet hoodie"> | <img src="assets/crown.png" width="140" alt="ZENO wearing a gold crown"> |
| Available from the start | 25% saved | 50% saved | 100% saved |

## Project structure

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Demo welcome screen, app views, and dialogs |
| [theme.js](theme.js) | Theme initialization and local storage migration |
| [vercel.json](vercel.json) | Static hosting configuration and security headers |
| [app.js](app.js) | Transactions, savings, local storage, and ZENO’s dialogue |
| [zeno.js](zeno.js) | Three.js model, expressions, and animations |
| [styles.css](styles.css) and [zeno.css](zeno.css) | Responsive layouts, themes, and mascot styling |
| [assets/](assets/) | Local dependencies, fonts, and outfit previews |

The 3D model uses WebGL 2 and respects the device’s reduced-motion preference. Browsers without WebGL 2 display a still image of the selected outfit.

The bundled [Three.js license](assets/THREE-LICENSE.txt) and [Outfit font license](assets/OUTFIT-LICENSE.txt) cover their respective assets.
