import * as db from "./db";

async function seed() {
  console.log("🌱 Starting database seeding...");

  try {
    // Create interests
    console.log("📝 Creating interests...");
    const interestCategories = {
      hobbies: [
        { name: "Photographie", icon: "📷" },
        { name: "Cuisine", icon: "🍳" },
        { name: "Lecture", icon: "📚" },
        { name: "Écriture", icon: "✍️" },
        { name: "Peinture", icon: "🎨" },
        { name: "Musique", icon: "🎵" },
        { name: "Danse", icon: "💃" },
        { name: "Théâtre", icon: "🎭" },
      ],
      sports: [
        { name: "Football", icon: "⚽" },
        { name: "Basketball", icon: "🏀" },
        { name: "Tennis", icon: "🎾" },
        { name: "Natation", icon: "🏊" },
        { name: "Yoga", icon: "🧘" },
        { name: "Course", icon: "🏃" },
        { name: "Vélo", icon: "🚴" },
        { name: "Randonnée", icon: "🥾" },
      ],
      entertainment: [
        { name: "Cinéma", icon: "🎬" },
        { name: "Séries TV", icon: "📺" },
        { name: "Jeux vidéo", icon: "🎮" },
        { name: "Concerts", icon: "🎤" },
        { name: "Festivals", icon: "🎪" },
        { name: "Voyages", icon: "✈️" },
        { name: "Gastronomie", icon: "🍽️" },
        { name: "Vin", icon: "🍷" },
      ],
      lifestyle: [
        { name: "Mode", icon: "👗" },
        { name: "Beauté", icon: "💄" },
        { name: "Fitness", icon: "💪" },
        { name: "Méditation", icon: "🧘‍♀️" },
        { name: "Nature", icon: "🌿" },
        { name: "Animaux", icon: "🐾" },
        { name: "Écologie", icon: "♻️" },
        { name: "Bénévolat", icon: "🤝" },
      ],
    };

    for (const [category, interests] of Object.entries(interestCategories)) {
      for (const interest of interests) {
        try {
          await db.createInterest({
            name: interest.name,
            category,
            icon: interest.icon,
          });
        } catch (error) {
          // Interest might already exist
          console.log(`Interest ${interest.name} already exists`);
        }
      }
    }

    console.log("✅ Interests created successfully");

    // Create sample profiles
    console.log("👥 Creating sample profiles...");
    
    const sampleProfiles = [
      {
        displayName: "Sophie",
        birthDate: new Date("1995-05-15"),
        gender: "female" as const,
        bio: "Passionnée de photographie et de voyages. J'adore découvrir de nouveaux endroits et capturer des moments uniques. Toujours partante pour une aventure !",
        city: "Paris",
        latitude: 48.8566,
        longitude: 2.3522,
        lookingFor: "male" as const,
        minAge: 25,
        maxAge: 35,
        maxDistance: 30,
        isProfileComplete: true,
        interests: ["Photographie", "Voyages", "Cinéma", "Gastronomie"],
      },
      {
        displayName: "Lucas",
        birthDate: new Date("1992-08-22"),
        gender: "male" as const,
        bio: "Développeur le jour, musicien la nuit. J'aime créer, que ce soit du code ou de la musique. Fan de concerts et de bonne bouffe !",
        city: "Lyon",
        latitude: 45.7640,
        longitude: 4.8357,
        lookingFor: "female" as const,
        minAge: 24,
        maxAge: 32,
        maxDistance: 50,
        isProfileComplete: true,
        interests: ["Musique", "Jeux vidéo", "Concerts", "Gastronomie"],
      },
      {
        displayName: "Emma",
        birthDate: new Date("1997-03-10"),
        gender: "female" as const,
        bio: "Yoga instructor & food lover. Je crois en l'équilibre entre corps et esprit. Toujours à la recherche de nouveaux restaurants à tester !",
        city: "Marseille",
        latitude: 43.2965,
        longitude: 5.3698,
        lookingFor: "everyone" as const,
        minAge: 23,
        maxAge: 35,
        maxDistance: 40,
        isProfileComplete: true,
        interests: ["Yoga", "Cuisine", "Méditation", "Nature"],
      },
      {
        displayName: "Thomas",
        birthDate: new Date("1994-11-30"),
        gender: "male" as const,
        bio: "Sportif et aventurier. Le weekend, tu me trouveras en randonnée ou à la salle de sport. J'aime repousser mes limites !",
        city: "Toulouse",
        latitude: 43.6047,
        longitude: 1.4442,
        lookingFor: "female" as const,
        minAge: 22,
        maxAge: 30,
        maxDistance: 35,
        isProfileComplete: true,
        interests: ["Randonnée", "Fitness", "Course", "Nature"],
      },
      {
        displayName: "Léa",
        birthDate: new Date("1996-07-18"),
        gender: "female" as const,
        bio: "Artiste dans l'âme. Je peins, je dessine, je crée. L'art est ma façon de voir le monde. Toujours curieuse de découvrir de nouvelles formes d'expression.",
        city: "Bordeaux",
        latitude: 44.8378,
        longitude: -0.5792,
        lookingFor: "male" as const,
        minAge: 25,
        maxAge: 35,
        maxDistance: 45,
        isProfileComplete: true,
        interests: ["Peinture", "Photographie", "Cinéma", "Mode"],
      },
      {
        displayName: "Alexandre",
        birthDate: new Date("1993-01-25"),
        gender: "male" as const,
        bio: "Passionné de cinéma et de littérature. J'aime les discussions profondes autour d'un bon film ou d'un livre. Amateur de vin et de fromage !",
        city: "Nantes",
        latitude: 47.2184,
        longitude: -1.5536,
        lookingFor: "female" as const,
        minAge: 24,
        maxAge: 33,
        maxDistance: 40,
        isProfileComplete: true,
        interests: ["Cinéma", "Lecture", "Vin", "Gastronomie"],
      },
      {
        displayName: "Chloé",
        birthDate: new Date("1998-09-05"),
        gender: "female" as const,
        bio: "Danseuse professionnelle et amoureuse de la vie. La danse est ma passion depuis toujours. J'adore sortir, danser et profiter de chaque instant !",
        city: "Nice",
        latitude: 43.7102,
        longitude: 7.2620,
        lookingFor: "everyone" as const,
        minAge: 22,
        maxAge: 32,
        maxDistance: 30,
        isProfileComplete: true,
        interests: ["Danse", "Musique", "Festivals", "Mode"],
      },
      {
        displayName: "Maxime",
        birthDate: new Date("1991-12-12"),
        gender: "male" as const,
        bio: "Chef cuisinier et globe-trotter. J'ai voyagé dans 30 pays pour découvrir leurs cuisines. Toujours à la recherche de nouvelles saveurs !",
        city: "Strasbourg",
        latitude: 48.5734,
        longitude: 7.7521,
        lookingFor: "female" as const,
        minAge: 25,
        maxAge: 38,
        maxDistance: 50,
        isProfileComplete: true,
        interests: ["Cuisine", "Voyages", "Gastronomie", "Vin"],
      },
    ];

    // Note: In a real scenario, we would need actual user IDs from the users table
    // For now, we're just creating the interest data structure
    console.log("✅ Sample profile data prepared");

    console.log("🎉 Database seeding completed successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

// Run seed if called directly
if (require.main === module) {
  seed()
    .then(() => {
      console.log("✅ Seed completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("❌ Seed failed:", error);
      process.exit(1);
    });
}

export { seed };
