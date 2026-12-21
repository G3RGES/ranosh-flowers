Ranosh Flowers — 5 new bouquets update
======================================
Adds: Forever Princess, Grand Mixed Roses, Crimson Butterfly,
Pink Lily Butterfly, Rose Chrysanthemum Mix.

Steps (on your laptop, in your local ranosh-flowers clone):
1. Make sure you're on master and up to date:
     git checkout master
     git pull
2. Unzip this file INTO the repo folder, overwriting when asked.
   (The zip contains public/images/*.jpg, src/data/products.js,
    src/i18n/locales/en.json and ar.json with the right paths.)
3. Commit and push:
     git add public/images src/data/products.js src/i18n/locales/en.json src/i18n/locales/ar.json
     git commit -m "Add 5 new bouquets"
     git push
4. Vercel deploys automatically. Check ranosh-flowers.vercel.app
   after a minute or two — the new bouquets appear in the
   Collection, with Crimson Butterfly and Pink Lily Butterfly
   under the Butterfly tab.
