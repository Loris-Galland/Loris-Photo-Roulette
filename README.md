# Loris Photo Roulette

A mobile game inspired by PhotoRoulette — create or join a party, share photos or videos, and guess who they belong to.

Built for fun with friends, with all features unlocked and no paywalls.

## Features

- **Create a game** — generate a 6-digit PIN and share it with friends
- **Join a game** — enter a PIN to instantly join a session
- **3 game modes** — Photo only, Video only, or Mixed
- **16 media per round** — a grid of 16 photos/videos to guess from
- **Refresh** — reroll the current media grid at any time
- **Voting** — tap a photo then pick who you think it belongs to
- **Scoreboard** — live ranking after each round
- **No ads, no subscription** — fully open for personal use

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Expo SDK 56 + expo-router |
| Language | TypeScript (strict) |
| UI | React Native |
| Animations | react-native-reanimated 4 |
| Storage | AsyncStorage |
| Backend (planned) | Supabase (real-time multiplayer) |

## Getting Started

```bash
npm install
npm start
```

Then scan the QR code with Expo Go on your phone.

## Project Structure

```
app/          # Screens (expo-router)
src/
  components/ # Reusable UI components
  services/   # Game logic & storage
  types/      # TypeScript types
  constants/  # Theme & design tokens
supabase/     # Edge functions & migrations (planned)
```
