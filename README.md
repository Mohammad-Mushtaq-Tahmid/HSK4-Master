# HSK4 Master Website

This is the standalone static landing page for HSK4 Master. It contains no Flutter app source, credentials, or backend configuration. The download buttons open the app's APKPure listing:

<https://apkpure.com/hsk-4-master-learn-chinese/com.example.chinese_learner_project>

## Files

- `index.html` — landing page
- `styles.css` — responsive layout, visual effects, and animations
- `script.js` — interactive practice preview and small UI behaviors
- `assets/app-icon.png` — website icon and brand mark

Bootstrap and Google Fonts are loaded from their public CDNs. The site uses system fonts if Google Fonts cannot load.

## Preview locally

From this folder, run:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Publish on GitHub Pages without exposing the app source

1. Create a **separate website-only repository**. Do not make the mobile-app repository public.
2. Unzip the website package and place `index.html`, `styles.css`, `script.js`, `README.md`, and the `assets` folder at the repository root.
3. Push only those website files to the website-only repository.
4. In that repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
6. Wait for the Pages deployment to finish. The site URL will appear in the Pages settings.

GitHub Pages publishes website files from the selected repository, while repository visibility determines who can access that repository's source. Keeping the app repository private is essential if its code must not be public.
