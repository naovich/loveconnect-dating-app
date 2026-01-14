#!/bin/bash

# Script de démarrage complet de l'application Dating App
# Ce script installe les dépendances, configure la base de données, et lance l'application

set -e  # Arrêter en cas d'erreur

echo "🚀 Démarrage de l'application Dating App..."
echo ""

# Couleurs pour les messages
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Vérifier que Node.js et pnpm sont installés
echo -e "${BLUE}📦 Vérification des prérequis...${NC}"
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez installer Node.js 22+ d'abord."
    exit 1
fi

if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm n'est pas installé. Installation de pnpm..."
    npm install -g pnpm
fi

echo -e "${GREEN}✅ Prérequis vérifiés${NC}"
echo ""

# Installer les dépendances
echo -e "${BLUE}📦 Installation des dépendances...${NC}"
pnpm install
echo -e "${GREEN}✅ Dépendances installées${NC}"
echo ""

# Générer et appliquer les migrations de base de données
echo -e "${BLUE}🗄️  Configuration de la base de données...${NC}"
pnpm db:push
echo -e "${GREEN}✅ Base de données configurée${NC}"
echo ""

# Exécuter le seed
echo -e "${BLUE}🌱 Peuplement de la base de données avec des données de test...${NC}"
npx tsx server/seed.ts
echo -e "${GREEN}✅ Données de test créées${NC}"
echo ""

# Lancer l'application
echo -e "${BLUE}🚀 Lancement de l'application...${NC}"
echo ""
echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${YELLOW}                    APPLICATION PRÊTE !${NC}"
echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo -e "${GREEN}📱 Pour tester sur mobile :${NC}"
echo "   1. Installez Expo Go sur votre téléphone (iOS/Android)"
echo "   2. Scannez le QR code qui va s'afficher"
echo ""
echo -e "${GREEN}🌐 Pour tester sur web :${NC}"
echo "   Ouvrez le lien Metro qui va s'afficher"
echo ""
echo -e "${GREEN}🔧 API Backend :${NC}"
echo "   http://localhost:3000"
echo ""
echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

# Lancer l'application
pnpm dev
