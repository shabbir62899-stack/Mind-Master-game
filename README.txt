Local run: python3 -m http.server
Hosting: upload everything, keeping folders, to an HTTPS host.
Updates: change 'mm-v2' in service-worker.js after any edit.
Google Play: enter the hosted URL in PWABuilder (or use Bubblewrap) to make a signed AAB.
Then publish the generated assetlinks.json at https://YOUR-DOMAIN/.well-known/assetlinks.json (domain root).
Before submitting: add your contact details to privacy.html, keep the signing key safe, and check current Play Console requirements.
