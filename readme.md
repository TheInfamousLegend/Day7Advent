# Gifting Tree

A small web page where visitors can hang a gift ornament with a message on a shared Christmas tree.

## How it works
1. Click **leave me a gift!**
2. Tap anywhere on the tree to pick a spot.
3. Choose one of the three gifts (`gift1.png`, `gift2.png`, `gift3.png`), write a message (and optional name), and click **hang it!**.
4. Click any gift on the tree to read its message.

## Files
- `index.html` — page layout, write/read dialogs, Firebase compat SDK scripts
- `main.css` — styling, layered pine/candlelight background, gift positioning
- `script.js` — placement flow, dialog handling, Firebase Realtime Database sync (`gifts` ref)
- `tree.png`, `gift1.png`, `gift2.png`, `gift3.png` — tree and ornament images

## Running
Open `index.html` in a browser (or serve the folder with any static server). Gifts are synced through the Firebase Realtime Database configured in `script.js`.

## Notes
- To use your own database, replace `firebaseConfig` in `script.js` and configure Realtime Database rules.
