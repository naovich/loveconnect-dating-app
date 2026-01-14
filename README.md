# 💕 Dating App - Application de Rencontres

Application mobile de rencontres moderne développée avec React Native, TypeScript, Expo, et une architecture backend complète.

## 🚀 Démarrage Rapide

### Prérequis

- Node.js 22+ et pnpm
- Expo Go app sur votre téléphone (iOS ou Android)
- Compte Manus (pour l'authentification)

### Installation et Lancement

```bash
# Installer les dépendances
pnpm install

# Lancer l'application (serveur backend + Metro bundler)
pnpm dev

# Scanner le QR code avec Expo Go pour tester sur mobile
```

L'application sera accessible via :
- **Mobile**: Scanner le QR code affiché dans le terminal avec Expo Go
- **Web**: Ouvrir le lien Metro affiché dans le terminal
- **API Backend**: http://localhost:3000

## 📱 Fonctionnalités

### ✅ Implémenté

- **Authentification**: Connexion via Manus OAuth
- **Profils utilisateurs**: Création et édition de profil complet
- **Photos**: Upload et gestion de jusqu'à 6 photos
- **Intérêts**: Sélection d'intérêts parmi 32 catégories
- **Découverte**: Swipe sur des profils (like, nope, super like)
- **Matching**: Système de matching automatique
- **Messages**: Chat entre matches
- **Notifications**: Notifications pour matches et messages
- **Préférences**: Filtres de recherche (âge, distance, genre)

### 🎨 Design

- **Couleurs**: Rouge-rose (#FF4458) et blanc
- **Thème**: Support du mode sombre
- **Icônes**: Utilisation maximale d'emojis et icônes
- **UI/UX**: Design iOS HIG compliant

## 🏗️ Architecture

### Stack Technique

- **Frontend**: React Native 0.81, Expo SDK 54, TypeScript 5.9
- **Styling**: NativeWind 4 (Tailwind CSS)
- **Navigation**: Expo Router 6
- **Backend**: Express.js, tRPC
- **Base de données**: MySQL (via Drizzle ORM)
- **Authentification**: Manus OAuth + JWT
- **Stockage**: S3-compatible (MinIO en local)

### Structure du Projet

```
dating-app/
├── app/                      # Écrans de l'application
│   ├── (tabs)/              # Navigation par tabs
│   │   ├── index.tsx        # Écran de découverte
│   │   ├── matches.tsx      # Écran des matches
│   │   └── profile.tsx      # Écran de profil
│   └── _layout.tsx          # Layout racine
├── components/              # Composants réutilisables
│   ├── ui/                  # Composants UI de base
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── tag.tsx
│   │   └── card.tsx
│   └── screen-container.tsx
├── server/                  # Backend
│   ├── db.ts               # Fonctions de base de données
│   ├── routers.ts          # Routes tRPC
│   ├── seed.ts             # Script de seed
│   └── _core/              # Framework backend
├── drizzle/                # Schéma de base de données
│   ├── schema.ts           # Définition des tables
│   └── migrations/         # Migrations SQL
├── lib/                    # Utilitaires
│   ├── trpc.ts            # Client tRPC
│   └── utils.ts           # Fonctions utilitaires
├── hooks/                  # Hooks React
│   ├── use-auth.ts        # Hook d'authentification
│   └── use-colors.ts      # Hook de thème
├── theme.config.js         # Configuration du thème
├── design.md              # Document de design
└── todo.md                # Liste des tickets
```

## 🗄️ Base de Données

### Tables

1. **users**: Utilisateurs (authentification)
2. **profiles**: Profils étendus
3. **photos**: Photos des profils
4. **interests**: Intérêts disponibles
5. **userInterests**: Intérêts des utilisateurs
6. **swipes**: Actions de swipe
7. **matches**: Matches entre utilisateurs
8. **messages**: Messages de chat
9. **notifications**: Notifications
10. **reports**: Signalements

### Migrations

```bash
# Générer une nouvelle migration après modification du schéma
pnpm drizzle-kit generate

# Appliquer les migrations
pnpm db:push
```

### Seed

```bash
# Peupler la base de données avec des données de test
npx tsx server/seed.ts
```

Le script de seed crée :
- 32 intérêts répartis en 4 catégories (hobbies, sports, entertainment, lifestyle)
- 8 profils d'exemple avec photos et intérêts

## 🔧 Scripts Disponibles

```bash
# Développement
pnpm dev                    # Lance backend + Metro bundler
pnpm dev:server            # Lance uniquement le backend
pnpm dev:metro             # Lance uniquement Metro

# Build
pnpm build                 # Build le backend pour production
pnpm start                 # Lance le backend en production

# Qualité de code
pnpm check                 # Vérification TypeScript
pnpm lint                  # Linting ESLint
pnpm format                # Formatage Prettier

# Base de données
pnpm db:push               # Génère et applique les migrations

# Tests
pnpm test                  # Lance les tests Vitest

# Mobile
pnpm android               # Lance sur Android
pnpm ios                   # Lance sur iOS
pnpm qr                    # Génère le QR code Expo
```

## 🎯 API Backend

### Endpoints tRPC

#### Authentification
- `auth.me`: Récupérer l'utilisateur connecté
- `auth.logout`: Se déconnecter

#### Profils
- `profile.get`: Récupérer son profil
- `profile.create`: Créer un profil
- `profile.update`: Mettre à jour son profil

#### Photos
- `photos.list`: Lister ses photos
- `photos.add`: Ajouter une photo
- `photos.delete`: Supprimer une photo
- `photos.updateOrder`: Réorganiser les photos

#### Intérêts
- `interests.list`: Lister tous les intérêts
- `interests.userInterests`: Lister ses intérêts
- `interests.add`: Ajouter un intérêt
- `interests.remove`: Retirer un intérêt

#### Découverte
- `discovery.getProfiles`: Obtenir des profils à swiper

#### Swipes
- `swipes.create`: Créer un swipe (like/nope/superlike)

#### Matches
- `matches.list`: Lister ses matches
- `matches.unmatch`: Unmatch un utilisateur

#### Messages
- `messages.list`: Lister les messages d'un match
- `messages.send`: Envoyer un message
- `messages.markAsRead`: Marquer comme lu
- `messages.unreadCount`: Nombre de messages non lus

#### Notifications
- `notifications.list`: Lister ses notifications
- `notifications.markAsRead`: Marquer comme lue
- `notifications.unreadCount`: Nombre de notifications non lues

#### Signalements
- `reports.create`: Signaler un utilisateur

## 🎨 Personnalisation du Thème

Le thème est configuré dans `theme.config.js` :

```javascript
const themeColors = {
  primary: { light: '#FF4458', dark: '#FF5A6D' },
  background: { light: '#FFFFFF', dark: '#0F0F0F' },
  surface: { light: '#FAFAFA', dark: '#1A1A1A' },
  foreground: { light: '#1A1A1A', dark: '#F5F5F5' },
  muted: { light: '#6B6B6B', dark: '#A0A0A0' },
  border: { light: '#E5E5E5', dark: '#2A2A2A' },
  success: { light: '#10B981', dark: '#10B981' },
  warning: { light: '#F59E0B', dark: '#F59E0B' },
  error: { light: '#EF4444', dark: '#EF4444' },
};
```

## 🔐 Sécurité

- **Authentification**: OAuth 2.0 via Manus
- **Sessions**: JWT avec HttpOnly cookies
- **Base de données**: Requêtes préparées via Drizzle ORM
- **Validation**: Zod pour la validation des entrées
- **CORS**: Configuration restrictive en production

## 📦 Déploiement

### Backend

```bash
# Build
pnpm build

# Lancer en production
NODE_ENV=production pnpm start
```

### Mobile

1. Créer un checkpoint via l'interface Manus
2. Cliquer sur "Publish" dans l'interface
3. L'application sera déployée automatiquement

## 🐛 Dépannage

### Le serveur ne démarre pas

```bash
# Vérifier que les dépendances sont installées
pnpm install

# Vérifier la connexion à la base de données
# Les credentials sont dans les variables d'environnement
```

### Erreurs TypeScript

```bash
# Nettoyer et réinstaller
rm -rf node_modules
pnpm install
pnpm check
```

### L'app ne se connecte pas au backend

- Vérifier que le backend est lancé (port 3000)
- Vérifier les variables d'environnement `EXPO_PUBLIC_API_BASE_URL`
- Sur mobile, vérifier que vous êtes sur le même réseau

## 📝 Licence

Ce projet est un template d'application. Libre d'utilisation et de modification.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📞 Support

Pour toute question ou problème, consultez la documentation ou contactez l'équipe de développement.

---

Développé avec ❤️ par Manus
