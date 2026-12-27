# TP 9 : Client React pour l'API REST bancaire

Application **React** avec Bootstrap et Axios, qui consomme l'API **`@RestController` du TP8**. Elle affiche la liste des comptes et permet d'en **ajouter** un par un formulaire ou d'en **supprimer**.

| | |
|---|---|
| Stack | React 18, Vite 6, Axios, Bootstrap 5 |
| API utilisée | `http://localhost:8086/banque` (TP8, qui doit être démarré) |
| Lancement | `npm install` puis `npm run dev`, ou double-clic sur **`run.bat`** (sert le build `dist/` avec `node server.js`, sans `npm install`) |
| URL | http://localhost:5173 (le port 3000 de l'énoncé est occupé chez moi par Gitea) |

## Structure
```
src/
├── main.jsx                  # point d'entrée + import 'bootstrap/dist/css/bootstrap.min.css'
├── config.js                 # API_BASE_URL = "http://localhost:8086/banque"
├── App.jsx                   # etat "comptes", chargement (useEffect), suppression
└── components/
    ├── CompteForm.jsx        # formulaire controle (useState) -> axios.post
    └── CompteList.jsx        # tableau Bootstrap (map + key)
server.js                     # serveur statique Node sans dependance (sert dist/)
```

## Étapes réalisées
0. **Node.js et npm** sont installés (`node -v`, `npm -v`).
1. **Initialisation** : le projet est créé avec **Vite** plutôt qu'avec `create-react-app`. CRA est déprécié et n'est plus maintenu, mais la structure `src/` et les composants restent identiques. Bootstrap est installé et importé dans `main.jsx`.
2. **Endpoint centralisé** : `src/config.js` exporte `API_BASE_URL`.
3. **`CompteList`** : un tableau Bootstrap. Chaque ligne a une clé unique, `key={compte.id}`.
4. **`CompteForm`** : un formulaire contrôlé. `useState`, `handleChange` (`[e.target.name]: e.target.value`) et `handleSubmit` (`e.preventDefault()` puis `axios.post`).
5. **`App`** assemble le formulaire en haut et la liste en dessous. La liste est **rechargée après chaque ajout ou suppression**, grâce à la fonction `onAdded`.
6. **Test** dans le navigateur.

```jsx
// App.jsx
const loadComptes = useCallback(() => {
  axios.get(`${API_BASE_URL}/comptes`, { headers: { Accept: 'application/json' } })
       .then(response => setComptes(response.data));
}, []);
useEffect(() => { loadComptes(); }, [loadComptes]);   // au montage du composant
```

### Corrections par rapport au code de l'énoncé
- **Mauvais guillemets** : `axios.get('${API_BASE_URL}/comptes')` est écrit entre apostrophes, donc `${…}` n'est jamais remplacé et la requête part vers une URL littérale. Il faut des **backticks** : `` `${API_BASE_URL}/comptes` ``.
- **Import manquant** : `CompteForm` utilisait `API_BASE_URL` sans l'importer.
- **Type par défaut** : il valait `''`, donc la valeur par défaut du `<select>` n'était jamais envoyée. Elle vaut maintenant `COURANT`.
- **Liste non rafraîchie** : l'état est remonté dans `App`, qui recharge la liste après un ajout.
- **`alert()` remplacé** par un message Bootstrap, qui n'est pas bloquant.
- **En-tête `Accept: application/json`** forcé, parce que le TP8 sait aussi répondre en XML.
- **CORS** : le TP8 autorise l'origine du front avec `@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})`.

## Captures d'écran
La liste est chargée depuis l'API du TP8 au démarrage (`useEffect` → `GET /banque/comptes`) :
![liste](screenshots/01-liste-chargee-depuis-api.jpg)

Formulaire rempli (solde 12500.75, date 26/12/2026, type Épargne) :
![form](screenshots/02-formulaire-rempli.jpg)

Après « Ajouter » : le `POST` renvoie **HTTP 201**, le compte 6 apparaît dans la liste rechargée et le formulaire est vidé :
![ajout](screenshots/03-compte-ajoute-201.jpg)

Bouton « Supprimer » sur le compte 4 : le `DELETE` est envoyé, puis la liste est rechargée sans ce compte :
![suppression](screenshots/04-compte-4-supprime.jpg)

## Résumé pour le QCM
- **Composant React** : une fonction qui retourne du **JSX**. Les données arrivent par les **props**, et l'état local est géré avec **`useState`**.
- **`useEffect(fn, [])`** : la fonction s'exécute **une seule fois, au montage** du composant, grâce au tableau vide. C'est l'endroit idéal pour l'appel API initial. Avec des dépendances `[x]`, elle s'exécute à chaque changement de `x`.
- **Axios** : `axios.get`, `post`, `put`, `delete` renvoient des **promesses** (`.then`, `.catch`). Les données sont dans `response.data`.
- **Formulaire contrôlé** : la valeur de chaque champ vient de l'état (`value={…}`) et est mise à jour par `onChange`. `e.preventDefault()` empêche le rechargement de la page.
- **`key`** dans une liste rendue avec `map` : un identifiant stable qui permet à React de mettre à jour efficacement le DOM.
- **Template literals** : `` `${variable}` `` s'écrit avec des **backticks**, jamais entre apostrophes.
- **CORS** : un navigateur bloque l'appel d'une autre origine (port 5173 vers 8086) si le serveur ne l'autorise pas. Côté Spring, on l'autorise avec `@CrossOrigin`.
- **SPA** : le front (React) et le back (API REST) sont séparés et communiquent en JSON par HTTP.
- **Outils** : `create-react-app` (port 3000, déprécié) ou **Vite** (port 5173, plus rapide). Dans les deux cas, on lance `npm start` ou `npm run dev`.
