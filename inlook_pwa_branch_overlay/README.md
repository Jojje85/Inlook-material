# Inlook PWA Overlay (HTML)

Denna overlay lägger till PWA-stöd i din befintliga HTML-app:

## Filer
- `manifest.webmanifest`, `service-worker.js`, `_headers`, `_redirects`
- `icons/` och `splash/`
- `snippets/head.html`, `snippets/install-banner.html`, `snippets/beforeinstallprompt.js`, `snippets/sw-register.js`

## Integrering
1. **Lägg in taggarna** från `snippets/head.html` i din `index.html` `<head>`.
2. **Lägg in banner** från `snippets/install-banner.html` i `<body>`.
3. **Registrera SW**: lägg innehållet i `snippets/sw-register.js` i ett `<script>` sist i `<body>`.
4. **beforeinstallprompt**: inkludera `snippets/beforeinstallprompt.js` efter din app-bundle.
5. Lägg mapparna `icons/` och `splash/` samt filerna `manifest.webmanifest`, `service-worker.js`, `_headers`, `_redirects` i projektets rot.

## GitHub (webbgränssnitt)
- Öppna ditt repo → klicka på **main**-menyn → skriv `feature/pwa` och **Create branch**.
- Klicka **Add file → Upload files** och dra in innehållet från denna ZIP.
- Välj **Commit directly to feature/pwa** med meddelandet `feat(pwa): add manifest, SW, icons, splash, install prompt`.
- Klicka **Compare & pull request** → skapa PR mot `main`.

## Netlify
- Om siten redan är kopplad till ditt repo: PR skapar en **Deploy Preview**. Testa installation där.
- Annars: **Site settings → Build & deploy → Link to Git** och välj ditt repo.

## Felsökning
- **Chrome DevTools → Application → Manifest**: kolla att manifest hittas och ikoner är gröna.
- **Service Workers**: se att SW är Active.
- **iOS**: installation via Safari → Dela → Lägg till på hemskärmen.
