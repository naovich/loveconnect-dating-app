# Design Document - Application de Rencontres

## Vue d'ensemble

Application mobile de rencontres moderne avec un design épuré, privilégiant les icônes et une expérience utilisateur fluide. L'application utilise une palette de couleurs rouge-rose et blanc, créant une atmosphère chaleureuse et romantique.

## Palette de couleurs

### Couleurs principales
- **Primary (Rouge-Rose)**: `#FF4458` (light) / `#FF5A6D` (dark)
- **Background**: `#FFFFFF` (light) / `#0F0F0F` (dark)
- **Surface**: `#FAFAFA` (light) / `#1A1A1A` (dark)
- **Foreground (Texte)**: `#1A1A1A` (light) / `#F5F5F5` (dark)
- **Muted (Texte secondaire)**: `#6B6B6B` (light) / `#A0A0A0` (dark)
- **Border**: `#E5E5E5` (light) / `#2A2A2A` (dark)

### Couleurs d'état
- **Success**: `#10B981` (match réussi)
- **Warning**: `#F59E0B` (notifications)
- **Error**: `#EF4444` (erreurs)

## Architecture des écrans

### 1. Écran d'Onboarding (Première utilisation)
**Contenu:**
- 3-4 slides de présentation avec illustrations
- Slide 1: "Trouvez l'amour" - Introduction à l'app
- Slide 2: "Swipez pour matcher" - Explication du système de swipe
- Slide 3: "Chattez et rencontrez" - Fonctionnalité de chat
- Slide 4: "Commencez maintenant" - CTA pour inscription

**Fonctionnalité:**
- Navigation par swipe horizontal
- Indicateurs de pagination (dots)
- Bouton "Passer" en haut à droite
- Bouton "Suivant" / "Commencer" en bas

### 2. Écran de Connexion / Inscription
**Contenu:**
- Logo de l'application centré en haut
- Titre "Bienvenue"
- Sous-titre "Trouvez votre moitié"
- Formulaire de connexion (email + mot de passe)
- Lien "Mot de passe oublié?"
- Bouton principal "Se connecter"
- Séparateur "ou"
- Bouton secondaire "Créer un compte"

**Fonctionnalité:**
- Validation des champs en temps réel
- Affichage/masquage du mot de passe
- Gestion des erreurs de connexion

### 3. Écran de Création de Profil
**Contenu:**
- Barre de progression (étapes 1-5)
- Étape 1: Photos (minimum 2, maximum 6)
- Étape 2: Informations de base (nom, âge, genre)
- Étape 3: Bio (description courte)
- Étape 4: Intérêts (sélection de tags)
- Étape 5: Préférences de recherche (âge, distance)

**Fonctionnalité:**
- Upload de photos depuis la galerie
- Réorganisation des photos par drag & drop
- Validation à chaque étape
- Boutons "Précédent" et "Suivant"

### 4. Écran Principal - Découverte (Tab 1)
**Contenu:**
- Carte de profil occupant 70% de l'écran
  - Photo principale en plein écran
  - Gradient overlay en bas
  - Nom, âge en grand
  - Distance, ville en petit
  - Icône "i" pour voir plus d'infos
- Boutons d'action en bas:
  - Bouton "Nope" (X rouge) à gauche
  - Bouton "Super Like" (étoile bleue) au centre
  - Bouton "Like" (cœur rose) à droite

**Fonctionnalité:**
- Swipe gauche = Nope
- Swipe droite = Like
- Swipe haut = Super Like
- Tap sur la carte = Voir profil complet
- Animation de feedback pour chaque action
- Haptic feedback

### 5. Écran Profil Détaillé (Modal)
**Contenu:**
- Galerie de photos (scroll horizontal)
- Nom, âge, distance
- Bio complète
- Liste d'intérêts (tags)
- Informations additionnelles (taille, éducation, etc.)
- Boutons d'action en bas (identiques à l'écran principal)

**Fonctionnalité:**
- Scroll vertical pour voir toutes les infos
- Navigation entre photos par swipe horizontal
- Indicateurs de position des photos
- Bouton retour en haut à gauche

### 6. Écran Matches (Tab 2)
**Contenu:**
- Section "Nouveaux Matches" en haut
  - Scroll horizontal de photos circulaires
  - Badge "NEW" sur les matches récents
- Section "Messages"
  - Liste verticale des conversations
  - Photo, nom, dernier message, timestamp
  - Badge de notification pour messages non lus

**Fonctionnalité:**
- Tap sur un nouveau match = Modal de célébration puis chat
- Tap sur une conversation = Ouvrir le chat
- Swipe gauche sur conversation = Bouton "Unmatch"
- Pull to refresh

### 7. Modal de Match
**Contenu:**
- Animation de célébration (confettis)
- Photos des deux utilisateurs côte à côte
- Texte "C'est un Match!"
- Message "Vous vous plaisez mutuellement"
- Bouton "Envoyer un message"
- Bouton "Continuer à swiper"

**Fonctionnalité:**
- Apparaît automatiquement lors d'un match
- Animation d'entrée
- Haptic feedback

### 8. Écran Chat
**Contenu:**
- Header:
  - Bouton retour
  - Photo + nom du match
  - Bouton menu (3 points)
- Zone de messages (scroll inversé)
  - Bulles de messages (roses pour l'utilisateur, grises pour le match)
  - Timestamps
  - Indicateurs de lecture
- Barre de saisie en bas:
  - Champ de texte
  - Bouton emoji
  - Bouton envoyer (icône avion)

**Fonctionnalité:**
- Envoi de messages texte
- Affichage en temps réel
- Indicateur "en train d'écrire..."
- Menu: Voir profil, Unmatch, Signaler

### 9. Écran Profil Utilisateur (Tab 3)
**Contenu:**
- Section photos (galerie éditable)
- Informations personnelles
- Bio
- Intérêts
- Bouton "Modifier le profil"
- Section paramètres:
  - Préférences de découverte
  - Notifications
  - Confidentialité
  - À propos
  - Déconnexion

**Fonctionnalité:**
- Édition inline des informations
- Gestion des photos
- Navigation vers les sous-écrans de paramètres

### 10. Écran Édition de Profil
**Contenu:**
- Formulaire complet avec tous les champs éditables
- Gestion des photos
- Sauvegarde automatique

**Fonctionnalité:**
- Validation en temps réel
- Upload/suppression de photos
- Bouton "Enregistrer" en haut à droite

### 11. Écran Paramètres de Découverte
**Contenu:**
- Distance maximale (slider)
- Tranche d'âge (range slider)
- Genre recherché (sélection)
- Afficher mon profil (toggle)

**Fonctionnalité:**
- Mise à jour en temps réel
- Sauvegarde automatique

### 12. Écran Notifications
**Contenu:**
- Liste des notifications
  - Nouveaux matches
  - Nouveaux messages
  - Likes reçus
  - Super likes reçus

**Fonctionnalité:**
- Tap pour naviguer vers le contenu
- Swipe pour supprimer
- Badge de compteur sur l'icône de tab

## Flux utilisateur principaux

### Flux 1: Première utilisation
1. Lancement de l'app → Onboarding
2. Onboarding (swipe) → Écran de connexion
3. "Créer un compte" → Création de profil (5 étapes)
4. Profil complété → Écran de découverte

### Flux 2: Découverte et Match
1. Écran de découverte
2. Swipe droite (Like) sur un profil
3. Si match → Modal de match
4. "Envoyer un message" → Écran de chat
5. Conversation

### Flux 3: Consultation des matches
1. Tab "Matches"
2. Tap sur un nouveau match → Modal de match (si pas encore vue) → Chat
3. Tap sur une conversation → Chat

### Flux 4: Édition de profil
1. Tab "Profil"
2. "Modifier le profil" → Écran d'édition
3. Modification des informations
4. Retour automatique avec sauvegarde

## Principes de design

### Orientation et Usage
- **Portrait uniquement** (9:16)
- **Usage à une main** privilégié
- Boutons d'action principaux dans la zone de pouce (bas de l'écran)
- Navigation par tabs en bas

### Iconographie
- Utilisation maximale d'icônes pour réduire le texte
- Icônes SF Symbols sur iOS (Material Icons sur Android)
- Taille minimale: 24x24pt pour la lisibilité
- Icônes colorées uniquement pour les actions principales

### Typographie
- Titres: Bold, 24-32pt
- Corps de texte: Regular, 16pt
- Texte secondaire: Regular, 14pt
- Line-height: 1.4-1.5x la taille de police

### Espacement
- Padding écran: 16-20pt
- Espacement entre éléments: 12-16pt
- Espacement entre sections: 24-32pt

### Animations
- Durée: 200-300ms
- Easing: ease-out pour les entrées, ease-in pour les sorties
- Swipe cards: spring animation
- Modal: slide up from bottom
- Match celebration: scale + fade in

### Feedback utilisateur
- Haptic feedback sur toutes les actions importantes
- États de chargement avec spinners
- Messages de confirmation pour actions destructives
- Animations de feedback pour swipes

## Composants réutilisables

### Composants de base
1. **Button**: Primaire, secondaire, outline, icon-only
2. **Input**: Text, email, password, textarea
3. **Card**: Profil, message, notification
4. **Avatar**: Circulaire, avec badge de statut
5. **Badge**: Notification, compteur, statut
6. **Tag**: Intérêts, catégories
7. **Slider**: Range, simple
8. **Toggle**: Switch on/off
9. **Modal**: Bottom sheet, full screen
10. **TabBar**: Navigation principale

### Composants complexes
1. **SwipeCard**: Carte de profil avec gestures
2. **PhotoGallery**: Galerie avec navigation
3. **ChatBubble**: Bulle de message
4. **MatchAnimation**: Animation de célébration
5. **ProfileHeader**: Header de profil avec photo
6. **MessagePreview**: Aperçu de conversation
7. **InterestSelector**: Sélection d'intérêts

## Conformité iOS HIG

- Navigation par tabs en bas
- Bouton retour en haut à gauche
- Actions principales en haut à droite
- Modals en bottom sheet
- Pull to refresh
- Swipe gestures
- Haptic feedback
- Safe area handling
- Dark mode support
- Accessibilité (VoiceOver, Dynamic Type)

## Notes techniques

- Toutes les images doivent être optimisées (WebP)
- Lazy loading pour les listes longues
- Cache des images de profil
- Préchargement des profils suivants
- Gestion offline (AsyncStorage pour données critiques)
- Animations performantes (react-native-reanimated)
- Gestures fluides (react-native-gesture-handler)
