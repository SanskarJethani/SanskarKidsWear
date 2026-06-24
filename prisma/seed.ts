import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Cleaning database...");
  await prisma.workoutExercise.deleteMany({});
  await prisma.workoutPlan.deleteMany({});
  await prisma.exercise.deleteMany({});
  await prisma.plan.deleteMany({});
  await prisma.gymLocation.deleteMany({});

  console.log("Seeding core clothing box plans...");
  await prisma.plan.create({
    data: {
      name: "Basic Cotton Box",
      slug: "silver-tier",
      price: 999.0,
      duration: 1,
      tier: "SILVER",
      description: "Essential organic cotton wear for everyday comfort.",
      features: JSON.stringify(["3 Everyday Cotton Outfits", "Age-specific curated designs", "100% Skin-friendly fabrics", "Free home delivery", "Easy size replacement"]),
      popular: false,
      active: true,
    },
  });

  await prisma.plan.create({
    data: {
      name: "Jaipur Festive Box",
      slug: "gold-tier",
      price: 1999.0,
      duration: 1,
      tier: "GOLD",
      description: "Traditional hand-block printed & heritage ethnic outfits.",
      features: JSON.stringify(["3 Premium Festive Outfits", "Authentic Jaipur Sanganeri prints", "Hand-embroidered details", "Accessory set included", "Priority custom sizing & delivery"]),
      popular: true,
      active: true,
    },
  });

  await prisma.plan.create({
    data: {
      name: "Royal Designer Box",
      slug: "platinum-tier",
      price: 3499.0,
      duration: 1,
      tier: "PLATINUM",
      description: "Elite hand-loomed luxury ethnic clothing and custom tailoring.",
      features: JSON.stringify(["4 Premium Designer Outfits", "Pure silk & hand-loomed fabrics", "Custom master-tailor fitting", "Matching footwear (Mojaris)", "Unlimited design customization", "Free home fashion consultant"]),
      popular: false,
      active: true,
    },
  });

  console.log("Seeding 20+ garment items (exercises)...");
  const clothesData = [
    // Ethnic Wear
    {
      name: "Sanganeri Printed Kurta",
      slug: "bench-press",
      muscleGroup: "Ethnic Wear",
      equipment: "100% Cotton",
      difficulty: "1 - 5 Years",
      instructions: "Premium Jaipur hand-block printed kurta with elegant sandals. Machine wash cold. Dry in shade.",
      tips: JSON.stringify(["Pairs beautifully with white pajamas", "Ideal for morning festivals", "Soft inner lining prevents skin itching"]),
    },
    {
      name: "Jaipuri Bandhani Leheriya Set",
      slug: "incline-dumbbell-press",
      muscleGroup: "Ethnic Wear",
      equipment: "Soft Silk-Blend",
      difficulty: "3 - 8 Years",
      instructions: "Bright bandhani print dhoti kurta set with matching sash. Dry clean only.",
      tips: JSON.stringify(["Perfect for wedding ceremonies", "Comes with an adjustable waist dhoti", "Very photogenic bright colors"]),
    },
    {
      name: "Heritage Sherwani Set",
      slug: "cable-fly",
      muscleGroup: "Ethnic Wear",
      equipment: "Raw Silk",
      difficulty: "5 - 12 Years",
      instructions: "Traditional heritage child sherwani with delicate gold embroidery. Dry clean recommended.",
      tips: JSON.stringify(["Comes with gold churidar pants", "Ideal for evening festive wear", "Embellished collar looks regal"]),
    },
    // Casual Wear
    {
      name: "Handblock Print Cotton Shirt",
      slug: "deadlift",
      muscleGroup: "Casual Wear",
      equipment: "Malmal Cotton",
      difficulty: "1 - 6 Years",
      instructions: "Ultra-breathable Malmal cotton shirt with miniature elephant hand-block print. Wash with mild detergent.",
      tips: JSON.stringify(["Great for casual hot summer days", "Breathable, lightweight skin feel", "Roll up sleeves for a smart look"]),
    },
    {
      name: "Indigo Blue Block Shorts",
      slug: "lat-pulldown",
      muscleGroup: "Casual Wear",
      equipment: "Dabu Indigo Cotton",
      difficulty: "2 - 7 Years",
      instructions: "Natural indigo dyed shorts with geometric patterns. Wash separately.",
      tips: JSON.stringify(["Elasticated waist for active kids", "Deep pockets for keeping small toys", "Matches well with solid white tees"]),
    },
    {
      name: "Ethnic Cotton Dungarees",
      slug: "t-bar-row",
      muscleGroup: "Casual Wear",
      equipment: "Khadi Cotton",
      difficulty: "6 - 24 Months",
      instructions: "Khadi cotton overall dungarees with animal embroidery patches. Gentle wash.",
      tips: JSON.stringify(["Cute snap buttons for easy diaper change", "Adjustable shoulder straps", "Soft skin feel for crawling babies"]),
    },
    // Western Wear
    {
      name: "Jaipur Floral Frock",
      slug: "squat",
      muscleGroup: "Western Wear",
      equipment: "Cotton Satin",
      difficulty: "2 - 10 Years",
      instructions: "A-line floral print summer frock with tie-up back bow. Wash inside out. Warm iron.",
      tips: JSON.stringify(["Perfect for birthday parties", "Inner cotton lining ensures comfort", "Includes a free matching hairband"]),
    },
    {
      name: "Indigo Block Print Jumpsuit",
      slug: "leg-press",
      muscleGroup: "Western Wear",
      equipment: "Organic Cotton",
      difficulty: "4 - 12 Years",
      instructions: "Stretched organic cotton comfort jumpsuit in indigo print. Machine wash cold.",
      tips: JSON.stringify(["Stylized belt at the waist", "Super comfy for playing in parks", "Slightly relaxed flowy fit"]),
    },
    {
      name: "Block Print Tiered Dress",
      slug: "romanian-deadlift",
      muscleGroup: "Western Wear",
      equipment: "Linen Cotton",
      difficulty: "3 - 9 Years",
      instructions: "Multi-tiered traditional print dress with flutter sleeves. Iron while damp.",
      tips: JSON.stringify(["Flowy tier design kids love to twirl in", "Very soft premium linen feel", "Elegant keyhole back design"]),
    }
  ];

  const exercises: { [key: string]: any } = {};

  for (const item of clothesData) {
    const createdItem = await prisma.exercise.create({
      data: {
        name: item.name,
        slug: item.slug,
        muscleGroup: item.muscleGroup,
        equipment: item.equipment,
        difficulty: item.difficulty,
        instructions: item.instructions,
        tips: item.tips,
        imageUrl: `https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=600&q=80`,
      },
    });
    exercises[item.slug] = createdItem;
  }

  console.log("Seeding core collections (workout plans)...");
  const collectionsData = [
    {
      name: "Jaipur Heritage Collection",
      slug: "push-day",
      category: "Ethnic Wear",
      difficulty: "All Ages",
      duration: 3,
      calories: 100,
      description: "Traditional hand-block Sanganeri printed outfits representing the true colors of Rajasthan.",
      featured: true,
      exercises: [
        { slug: "bench-press", sets: 1, reps: "1 Outfit", order: 1 },
        { slug: "incline-dumbbell-press", sets: 1, reps: "1 Outfit", order: 2 },
        { slug: "cable-fly", sets: 1, reps: "1 Outfit", order: 3 },
      ],
    },
    {
      name: "Indigo Summer Casuals",
      slug: "pull-day",
      category: "Casual Wear",
      difficulty: "1 - 7 Years",
      duration: 3,
      calories: 98,
      description: "Breezy handloomed indigo and khadi apparel designed for active playtime.",
      featured: true,
      exercises: [
        { slug: "deadlift", sets: 1, reps: "1 Shirt", order: 1 },
        { slug: "lat-pulldown", sets: 1, reps: "1 Shorts", order: 2 },
        { slug: "t-bar-row", sets: 1, reps: "1 Dungaree", order: 3 },
      ],
    },
    {
      name: "Princess Twirl Collection",
      slug: "legs-day",
      category: "Western Wear",
      difficulty: "2 - 12 Years",
      duration: 3,
      calories: 120,
      description: "Beautifully layered floral tiered frocks and jumpsuits with elegant artisan handprints.",
      featured: true,
      exercises: [
        { slug: "squat", sets: 1, reps: "1 Frock", order: 1 },
        { slug: "leg-press", sets: 1, reps: "1 Jumpsuit", order: 2 },
        { slug: "romanian-deadlift", sets: 1, reps: "1 Dress", order: 3 },
      ],
    },
  ];

  for (const cData of collectionsData) {
    const wp = await prisma.workoutPlan.create({
      data: {
        name: cData.name,
        slug: cData.slug,
        category: cData.category,
        difficulty: cData.difficulty,
        duration: cData.duration,
        calories: cData.calories,
        description: cData.description,
        featured: cData.featured,
        imageUrl: `https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80`,
      },
    });

    for (const exConfig of cData.exercises) {
      const exercise = exercises[exConfig.slug];
      if (exercise) {
        await prisma.workoutExercise.create({
          data: {
            workoutPlanId: wp.id,
            exerciseId: exercise.id,
            sets: exConfig.sets,
            reps: exConfig.reps,
            restSeconds: 0,
            order: exConfig.order,
          },
        });
      }
    }
  }

  console.log("Seeding 25+ Sanskar Kids boutique outlet stores...");
  const locationsData = [
    { name: "Sanskar Kids C-Scheme", city: "Jaipur", state: "Rajasthan", address: "MGF Mall, C-Scheme, Jaipur 302001", rating: 4.9 },
    { name: "Sanskar Kids Mansarovar", city: "Jaipur", state: "Rajasthan", address: "VT Road Market, Mansarovar, Jaipur 302020", rating: 4.8 },
    { name: "Sanskar Kids Malviya Nagar", city: "Jaipur", state: "Rajasthan", address: "Apex Mall, Malviya Nagar, Jaipur 302017", rating: 4.9 },
    { name: "Sanskar Kids Raja Park", city: "Jaipur", state: "Rajasthan", address: "Gali No 4, Raja Park, Jaipur 302004", rating: 4.7 },
    { name: "Sanskar Kids Vaishali Nagar", city: "Jaipur", state: "Rajasthan", address: "Amrapali Marg, Vaishali Nagar, Jaipur 302021", rating: 4.8 },
    { name: "Sanskar Kids Johri Bazar", city: "Jaipur", state: "Rajasthan", address: "Main Bazar Road, Johri Bazar, Jaipur 302003", rating: 4.6 },
    { name: "Sanskar Kids Colaba Boutique", city: "Mumbai", state: "Maharashtra", address: "12 Colaba Causeway, Mumbai 400001", rating: 4.8 },
    { name: "Sanskar Kids Bandra", city: "Mumbai", state: "Maharashtra", address: "55 Linking Road, Bandra West, Mumbai 400050", rating: 4.9 },
    { name: "Sanskar Kids Andheri", city: "Mumbai", state: "Maharashtra", address: "Veera Desai Road, Andheri West, Mumbai 400053", rating: 4.7 },
    { name: "Sanskar Kids Connaught Place", city: "Delhi", state: "Delhi", address: "Radial Road 4, Connaught Place, New Delhi 110001", rating: 4.8 },
    { name: "Sanskar Kids GK-2", city: "Delhi", state: "Delhi", address: "M-Block Market, Greater Kailash 2, New Delhi 110048", rating: 4.6 },
    { name: "Sanskar Kids Karol Bagh", city: "Delhi", state: "Delhi", address: "Pusa Road, Karol Bagh, New Delhi 110005", rating: 4.5 },
    { name: "Sanskar Kids Indiranagar", city: "Bengaluru", state: "Karnataka", address: "100 Feet Road, Indiranagar, Bengaluru 560038", rating: 4.9 },
    { name: "Sanskar Kids Koramangala", city: "Bengaluru", state: "Karnataka", address: "80 Feet Road, Koramangala, Bengaluru 560095", rating: 4.7 },
    { name: "Sanskar Kids HSR Layout", city: "Bengaluru", state: "Karnataka", address: "Sector 3, HSR Layout, Bengaluru 560102", rating: 4.8 },
    { name: "Sanskar Kids Koregaon Park", city: "Pune", state: "Maharashtra", address: "Lane 5, Koregaon Park, Pune 411001", rating: 4.9 },
    { name: "Sanskar Kids Kothrud", city: "Pune", state: "Maharashtra", address: "Paud Road, Kothrud, Pune 411038", rating: 4.7 },
    { name: "Sanskar Kids Jubilee Hills", city: "Hyderabad", state: "Telangana", address: "Road No. 36, Jubilee Hills, Hyderabad 500033", rating: 4.9 },
    { name: "Sanskar Kids Gachibowli", city: "Hyderabad", state: "Telangana", address: "DLF Cyber City Road, Gachibowli, Hyderabad 500032", rating: 4.8 },
    { name: "Sanskar Kids Nungambakkam", city: "Chennai", state: "Tamil Nadu", address: "Nungambakkam High Road, Chennai 600034", rating: 4.7 },
    { name: "Sanskar Kids Adyar", city: "Chennai", state: "Tamil Nadu", address: "Gandhi Nagar, Adyar, Chennai 600020", rating: 4.6 },
    { name: "Sanskar Kids CG Road", city: "Ahmedabad", state: "Gujarat", address: "CG Road, Navrangpura, Ahmedabad 380009", rating: 4.5 },
    { name: "Sanskar Kids Satellite", city: "Ahmedabad", state: "Gujarat", address: "Satellite Road, Ahmedabad 380015", rating: 4.6 },
    { name: "Sanskar Kids Salt Lake", city: "Kolkata", state: "West Bengal", address: "Sector 1, Salt Lake City, Kolkata 700064", rating: 4.7 },
    { name: "Sanskar Kids Park Street", city: "Kolkata", state: "West Bengal", address: "Park Street, Kolkata 700016", rating: 4.8 },
  ];

  const amenitiesList = ["AC Trial Rooms", "Toy Play Area", "Gift Wrapping", "Custom Fitting", "Design Consultation", "Soft Drinks Cafe"];

  for (let i = 0; i < locationsData.length; i++) {
    const loc = locationsData[i];
    const selectedAmenities = amenitiesList.filter((_, idx) => (i + idx) % 2 === 0);
    
    await prisma.gymLocation.create({
      data: {
        name: loc.name,
        city: loc.city,
        state: loc.state,
        address: loc.address,
        phone: `+91 98765 43${100 + i}`,
        email: `info.${loc.name.toLowerCase().replace(/\s+/g, "")}@sanskarkids.com`,
        lat: 26.9 + (i * 0.01),
        lng: 75.8 + (i * 0.01),
        amenities: JSON.stringify(selectedAmenities),
        timings: "10:00 AM - 09:00 PM",
        rating: loc.rating,
        active: true,
        imageUrl: `https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80`,
      },
    });
  }

  console.log("Sanskar Kids Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
