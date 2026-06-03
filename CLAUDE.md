@AGENTS.md

# PhotoRoulette

Jeu mobile multijoueur type PhotoRoulette — les joueurs partagent des photos/vidéos et devinent à qui elles appartiennent.

## Stack

| Couche | Technologie |
|--------|-------------|
| Framework | Expo SDK 56 + expo-router |
| Langage | TypeScript strict |
| UI | React Native |
| Animations | react-native-reanimated 4 |
| Stockage local | AsyncStorage |
| Backend (prévu) | Supabase Edge Functions (Deno) |
| Base de données (prévue) | Supabase (PostgreSQL) |
| Tests | jest-expo |

## Structure

```
app/                    # Routes expo-router
  _layout.tsx           # Root layout (dark theme, stack navigator)
  index.tsx             # Accueil — créer ou rejoindre
  create.tsx            # Créer une partie (mode Photo/Vidéo/Mixte)
  join.tsx              # Rejoindre avec un PIN 6 chiffres
  lobby/[pin].tsx       # Salle d'attente — liste des joueurs, PIN affiché
  game/[pin].tsx        # Jeu — grille 16 photos, sélection + vote
  results/[pin].tsx     # Résultats — classement de la manche

src/
  components/           # Composants réutilisables
  services/
    gameStore.ts        # Logique de jeu (create/join/state)
    storage.ts          # Persistance AsyncStorage
  types/index.ts        # Game, Player, MediaItem, Round, Vote, GameMode
  constants/
    theme.ts            # Design tokens — dark theme, violet/rose accent

supabase/
  functions/            # Edge Functions Deno (à venir : sync temps réel)
  migrations/           # Schéma PostgreSQL (à venir)
```

## Conventions

- Imports `@/` → `src/` (configuré dans babel.config.js + tsconfig.json)
- Thème sombre : `COLORS.bg = '#0A0A0F'`, accent primaire `#7C3AED` (violet)
- Boutons avec `transform: scale(0.97)` on press via `Pressable`
- Pas de tabs — navigation stack pure
- PIN = 6 chiffres générés aléatoirement côté host

## Scripts

```bash
npm start          # Expo dev server
npm run android    # Android
npm run ios        # iOS
npm test           # Jest
```
