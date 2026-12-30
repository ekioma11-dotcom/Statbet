# StatBet : branchements
La clé API-Sports est déjà dans config.js (visible publiquement). Le Worker ci-dessous permet de la cacher.
1. **API-Sports** : créez un compte sur dashboard.api-football.com et copiez la clé.
2. **Cloudflare Worker** : créez un Worker, collez worker.js, ajoutez le secret `API_KEY` et la variable `SITE` (ex. https://votre-site.netlify.app, sans / final). Copiez son adresse dans `apiProxy` de config.js.
3. **Firebase** : créez un projet, une base Firestore, collez firestore.rules dans Règles, ajoutez une application Web et copiez sa configuration dans config.js.
4. **Publication** : déposez le dossier sur app.netlify.com/drop.
5. **Publicité** : remplacez les blocs aux commentaires INSÉRER CODE PUB ICI dans app.js.

**Avant de gagner de l'argent** : l'offre gratuite d'API-Football est réservée à un usage non commercial et peut ne pas inclure la saison en cours. Vérifiez les conditions de chaque source et des régies (contenus de paris). N'utilisez qu'un bookmaker agréé. Publiez une page de confidentialité à jour (Firebase, publicité).
