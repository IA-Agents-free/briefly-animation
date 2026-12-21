# Mettre Briefly ANIMATION en ligne

Le site, le panneau admin, le bot Discord et l’API du quiz doivent fonctionner ensemble. Le dépôt contient un modèle Render qui les déploie dans un seul service Node avec stockage persistant. GitHub Pages et un bot lancé temporairement par GitHub Actions ne peuvent pas faire fonctionner le quiz complet.

## Mise en ligne du service

1. Cliquez sur **[Déployer Briefly sur Render](https://render.com/deploy?repo=https://github.com/IA-Agents-free/briefly-animation)**.
2. Connectez-vous ou créez un compte Render, puis autorisez l’accès au dépôt GitHub `IA-Agents-free/briefly-animation`.
3. Vérifiez le service `briefly-animation` et le disque `briefly-animation-data` proposés par `render.yaml`, choisissez le plan proposé et cliquez **Deploy**. Le disque persistant nécessite un plan Render payant; son prix actuel est indiqué avant confirmation chez Render.
4. Attendez la fin du déploiement. Dans **Logs**, repérez la ligne `Code de première configuration (à garder privé)`. Gardez ce code secret; il ne sert qu’une fois.
5. Ouvrez l’URL `https://…onrender.com` fournie par Render. La racine ouvre directement la configuration Briefly ANIMATION.

Le dépôt préconfigure `HOST`, `NODE_ENV`, `QUIZ_DATA_DIR` et Node 22. Render fournit le port et le HTTPS. Aucun secret GitHub Actions ni variable `QUIZ_API_URL` n’est requis. Le site et l’API ont la même origine. Le bot se connecte au démarrage du service; à l’ouverture du panel, Briefly le réveille s’il est hors ligne. Chaque connexion est automatiquement limitée à 20 minutes.

## Créer et inviter le bot Discord

Si tu as déjà le bot, garde son token à portée de main et passe à la configuration du panel.

1. Dans le [Discord Developer Portal](https://discord.com/developers/applications), crée une application, ouvre **Bot**, puis copie ou régénère le token.
2. Dans **OAuth2 → URL Generator**, coche le scope `bot` et les permissions **View Channels**, **Send Messages**, **Read Message History**, **Embed Links** et **Manage Roles**. Ouvre l’URL générée pour inviter le bot sur ton serveur.
3. Dans les paramètres Discord du serveur, place le rôle du bot au-dessus du rôle quiz que tu attribueras aux participants. Autorise les MP reçus par le bot.

Ne partage pas le token dans ce chat, ne le mets pas dans GitHub et ne l’ajoute pas aux secrets Actions. Tu le saisis directement dans le formulaire HTTPS du panel; il sera stocké sur le disque privé du service.

## Configuration initiale du panel

Dans le panel ouvert à l’URL Render :

1. **Code de première configuration** : le code copié dans les logs Render.
2. **Token du bot Discord** : le token de l’étape précédente.
3. **Clé API Google AI Studio** : crée-la dans [Google AI Studio](https://aistudio.google.com/apikey), puis colle-la dans le champ. Briefly utilise Gemini et Google Search pour préparer les questions.
4. **Mot de passe admin** : choisis un mot de passe d’au moins 12 caractères et conserve-le dans un gestionnaire de mots de passe.
5. Clique **Enregistrer et connecter**. Quand le bot est connecté, choisis le serveur Discord, les salons d’inscription, de règles, de lien du quiz et de podium, puis le rôle quiz. L’adresse publique est préremplie avec l’URL Render.
6. Clique **Enregistrer la configuration**.

Les clés Discord et Google sont envoyées uniquement au backend HTTPS et sauvegardées dans les fichiers privés du disque Render. Si tu as perdu le code de première configuration avant de l’utiliser, redémarre le service et copie le nouveau code affiché dans les logs.

## Lancer un quiz

Depuis le panel admin, dans l’ordre :

1. **Lancer les inscriptions** : publie le bouton d’inscription dans le salon choisi.
2. **Fermer les inscriptions** : désactive le bouton et fige les participants.
3. **Lancer le quiz** : génère cinq questions sur l’actualité de la veille, attribue le rôle, publie les règles et le lien, puis envoie un code privé à chaque joueur.
4. **Fin du quiz** : ferme la session et publie le lien du podium.

Les joueurs ouvrent le lien reçu en MP, saisissent leur code et répondent au QCM. Fais un essai avec un compte test avant le premier quiz réel; vérifie les permissions des salons, les MP et la hiérarchie des rôles.

## Ce qu’il faut faire toi-même

Je ne peux pas créer un compte Render/Discord/Google à ta place, accepter leurs conditions de service, choisir un forfait payant ni voir tes secrets privés. Les seules actions requises sont donc : autoriser le dépôt et déployer dans Render, fournir le token du bot dans le formulaire initial, fournir ta clé Google AI Studio et sélectionner les salons/rôles. N’envoie jamais ces secrets dans le chat.

Le service dépend d’un processus Node actif et d’un disque persistant pour garder la configuration et les scores. Si le service ou le disque est suspendu/supprimé, le bot et le quiz ne fonctionneront plus. Le bot est prévu pour une session de 20 minutes; s’il se déconnecte, ouvre le panel et reconnecte-le.
