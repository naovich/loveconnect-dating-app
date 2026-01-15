# TODO - Application de Rencontres

## Phase 1: Architecture et Configuration

- [x] Ticket 1: Configuration Docker (PostgreSQL + MinIO S3) et docker-compose
- [x] Ticket 2: Configuration Prisma et modèles de base de données
- [x] Ticket 3: Configuration Turbo Repo et structure monorepo
- [x] Ticket 4: Mise à jour du thème (couleurs rouge-rose et blanc)
- [x] Ticket 5: Création du système de design et composants de base

## Phase 2: Backend et API

- [x] Ticket 6: API d'authentification (inscription, connexion, JWT)
- [x] Ticket 7: API de gestion des profils utilisateurs
- [x] Ticket 8: API de gestion des photos (upload vers MinIO S3)
- [x] Ticket 9: API de découverte et recommandations
- [x] Ticket 10: API de matching (likes, super likes, matches)
- [x] Ticket 11: API de chat et messages en temps réel

## Phase 3: Composants UI Réutilisables

- [x] Ticket 12: Composant Button (primaire, secondaire, outline, icon-only)
- [x] Ticket 13: Composant Input (text, email, password, textarea)
- [x] Ticket 14: Composant Avatar et Badge
- [x] Ticket 15: Composant Tag et InterestSelector
- [x] Ticket 16: Composant Card et SwipeCard
- [ ] Ticket 17: Composant Modal et BottomSheet

## Phase 4: Authentification et Onboarding

- [ ] Ticket 18: Écran d'onboarding (slides de présentation)
- [ ] Ticket 19: Écran de connexion
- [ ] Ticket 20: Écran d'inscription
- [ ] Ticket 21: Écran de création de profil (étape 1: photos)
- [ ] Ticket 22: Écran de création de profil (étape 2: informations de base)
- [ ] Ticket 23: Écran de création de profil (étape 3: bio)
- [ ] Ticket 24: Écran de création de profil (étape 4: intérêts)
- [ ] Ticket 25: Écran de création de profil (étape 5: préférences)

## Phase 5: Découverte et Matching

- [x] Ticket 26: Écran principal de découverte avec SwipeCard
- [x] Ticket 27: Gestures de swipe (gauche, droite, haut)
- [x] Ticket 28: Animations et feedback pour les swipes
- [ ] Ticket 29: Écran de profil détaillé (modal)
- [ ] Ticket 30: Modal de célébration de match
- [ ] Ticket 31: Logique de matching et notifications

## Phase 6: Matches et Chat

- [x] Ticket 32: Écran des matches (liste et nouveaux matches)
- [ ] Ticket 33: Écran de chat (interface)
- [ ] Ticket 34: Fonctionnalité d'envoi de messages
- [ ] Ticket 35: Affichage en temps réel des messages
- [ ] Ticket 36: Indicateurs de lecture et "en train d'écrire"
- [ ] Ticket 37: Menu de chat (voir profil, unmatch, signaler)

## Phase 7: Profil Utilisateur

- [x] Ticket 38: Écran de profil utilisateur (vue)
- [ ] Ticket 39: Écran d'édition de profil
- [ ] Ticket 40: Gestion des photos de profil
- [ ] Ticket 41: Écran des paramètres de découverte
- [ ] Ticket 42: Écran des paramètres de notifications
- [ ] Ticket 43: Écran des paramètres de confidentialité

## Phase 8: Navigation et Finalisation

- [x] Ticket 44: Configuration de la navigation par tabs
- [ ] Ticket 45: Gestion des notifications push
- [ ] Ticket 46: Écran des notifications
- [ ] Ticket 47: Gestion du dark mode
- [ ] Ticket 48: Optimisations de performance

## Phase 9: Données de Test et Documentation

- [x] Ticket 49: Création du fichier de seed avec données de test
- [x] Ticket 50: Documentation complète du projet
- [x] Ticket 51: Script de démarrage en une commande
- [x] Ticket 52: Tests et validation finale
- [x] Ticket 53: Génération du logo de l'application

## Bugs à corriger

- [x] Bug: Erreur "Unmatched Route" persiste - Corriger complètement la navigation
- [x] Test: Tester toute la navigation de l'application (10 tests passés)

## Finalisation de l'application

- [x] Créer tous les écrans d'authentification et onboarding manquants
- [x] Implémenter la logique de connexion OAuth
- [x] Créer l'écran de chat et messagerie
- [x] Finaliser tous les tickets restants du planning

## Nouvelles demandes utilisateur

- [x] Créer un écran d'inscription avec email/mot de passe
- [x] Créer un écran de connexion avec email/mot de passe
- [x] Créer un flow d'onboarding pour saisir les informations de profil
- [x] Gérer l'authentification avec Drizzle et la base de données
- [x] Stocker les mots de passe de manière sécurisée (hashage bcrypt)
- [x] Créer les routes API pour inscription et connexion

## Bugs à corriger

- [ ] Bug: Le bouton "Terminer" dans l'onboarding ne fonctionne pas - Corriger la création de profil

## Restauration OAuth

- [x] Supprimer les écrans login et register personnalisés
- [x] Restaurer le système OAuth de Manus
- [x] Simplifier le flow d'authentification
- [ ] Tester la connexion OAuth et l'onboarding

## Version démonstration sans authentification

- [x] Supprimer les écrans de login et onboarding
- [x] Permettre l'accès direct aux écrans principaux
- [x] Créer des données de démonstration (profils fictifs)
- [x] Tester toutes les fonctionnalités sans authentification

## Authentification mock pour test

- [x] Créer un middleware qui injecte un utilisateur démo pour toutes les requêtes
- [x] Modifier le contexte tRPC pour accepter l'utilisateur démo
- [x] Tester l'application avec l'utilisateur démo

## Génération des photos de profil

- [x] Générer des photos réalistes pour les 5 profils de test
- [x] Uploader les photos vers S3 et obtenir les URLs
- [x] Ajouter les URLs des photos dans la table photos de la base de données
- [x] Vérifier que les photos s'affichent correctement dans l'application

## Ajout de profils supplémentaires

- [x] Générer 15 photos de profil supplémentaires (variété d'âges, styles, professions)
- [x] Créer les utilisateurs et profils dans la base de données
- [x] Uploader les photos vers S3
- [x] Ajouter les photos dans la table photos
- [ ] Tester que tous les profils s'affichent correctement

## Amélioration mode démo

- [x] Ajouter une variable d'environnement pour désactiver le filtre des profils déjà vus
- [x] Permettre de revoir les profils en boucle par défaut (mode démo)
