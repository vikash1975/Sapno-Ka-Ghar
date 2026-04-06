const mongoose = require('mongoose');
const Property = require('../models/Property');
const User = require('../models/User');
require('dotenv').config();

// Sample properties data
const properties = [
  {
    title: "The Obsidian Villa",
    description: "A stunning modern masterpiece featuring dramatic black concrete architecture and expansive glass walls that blur the line between indoor and outdoor living.",
    curatorNote: "The Obsidian Villa represents the pinnacle of contemporary design, where bold architectural statements meet luxurious comfort.",
    price: 12450000,
    location: {
      address: "90210 Bel Air Road",
      city: "Bel Air",
      region: "Los Angeles",
      country: "United States",
      postalCode: "90077",
      coordinates: { lat: 34.0835, lng: -118.4488 },
      neighborhood: "Bel Air"
    },
    specs: {
      bedrooms: 6,
      bathrooms: 8,
      sqft: 14200,
      lotSize: 2.5,
      yearBuilt: 2022,
      parking: 4,
      stories: 2
    },
    category: "Modernist",
    type: "Villa",
    status: "Available",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhBlhzmmnS7zHCFrjYCTA_oUiJ1co_yxU2p-xTinJtKR9mJhuvRLsgq9VmuzoY_-Tm2ax7KMwlsuRvIizLvxr0i436_MInh03Cw5f-ELE8AxjnSwIlm5dJcEJCEVLoh8ABtxi-zt-XnhFsv3yhSK7frtxwaXE0tHXcCIughwgP6M4U40p0sHKKWIVvk-UAEG9-Lkd4642J_9r1I_rvUwrqbBjvV0_FYgIz_SaX-PF-SFotCRjs9E3cFGEKylnUOJWzGHktx0qvqiE",
        alt: "Modern minimalist black concrete villa in a desert landscape at dusk with soft interior warm lighting reflecting on a pool",
        layoutId: "obsidian-main",
        isMain: true,
        order: 0
      }
    ],
    amenities: ["Infinity Pool", "Home Theater", "Wine Cellar", "Smart Home", "Gym", "Guest House"],
    features: ["Floor-to-ceiling windows", "Open floor plan", "Chef's kitchen", "Master suite with balcony", "Outdoor kitchen"],
    nearby: [
      { name: "Rodeo Drive", distance: 3.2, type: "Shopping" },
      { name: "UCLA Medical Center", distance: 5.8, type: "Hospital" },
      { name: "Beverly Hills Hotel", distance: 2.1, type: "Restaurant" }
    ],
    agent: {
      name: "Alexandra Sterling",
      email: "alexandra@luxe.com",
      phone: "+1-310-555-0123",
      company: "LUXE Real Estate",
      license: "BRE#02012345"
    },
    featured: true,
    priority: 10,
    tags: ["modern", "luxury", "contemporary", "bel air", "pool"]
  },
  {
    title: "Azure Horizon",
    description: "Perched on the Malibu coastline, this Mediterranean-inspired estate offers breathtaking ocean views and seamless indoor-outdoor living spaces.",
    curatorNote: "Azure Horizon captures the essence of California coastal living with its perfect blend of Mediterranean elegance and modern luxury.",
    price: 8900000,
    location: {
      address: "23000 Pacific Coast Highway",
      city: "Malibu",
      region: "California",
      country: "United States",
      postalCode: "90265",
      coordinates: { lat: 34.0259, lng: -118.7798 },
      neighborhood: "Malibu Colony"
    },
    specs: {
      bedrooms: 4,
      bathrooms: 5,
      sqft: 6850,
      lotSize: 1.8,
      yearBuilt: 2021,
      parking: 3,
      stories: 2
    },
    category: "Contemporary",
    type: "Estate",
    status: "Available",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBI32uvjHLRg8EYyNUxKd_1BGB14uNiucyr4LrrDp0HP9qB9QE_Gsm5c24Op9gIImfLcSJZ6g8JfHu_UxE6yAj9lSSwtzbzqdjxwV6sBF-qkajzO-tDjvRxr7MKmh3zwAFnk2yL2ZNrCyAXNC7bz6fE9H5THfYo6iMmGafntBzNFCvUA8hTIV0Uqmw4ygwDwK3yHWsasiD6miRHjk_unrVfvFZ8ScpVOwuSdwtYzsUJHBHExgmb9Yg9axvEMyMQXaH0tg6e9_p6MwM",
        alt: "Mediterranean style luxury mansion with terra cotta roof, lush palm gardens, and dramatic evening lighting under a deep blue sky",
        layoutId: "azure-main",
        isMain: true,
        order: 0
      }
    ],
    amenities: ["Beach Access", "Pool", "Outdoor Kitchen", "Guest House", "Wine Cellar"],
    features: ["Ocean views", "Private beach access", "Tennis court", "Home automation", "Solar panels"],
    nearby: [
      { name: "Zuma Beach", distance: 1.5, type: "Beach" },
      { name: "Malibu Country Club", distance: 3.8, type: "Golf" },
      { name: "Pepperdine University", distance: 8.2, type: "School" }
    ],
    agent: {
      name: "Michael Chen",
      email: "michael@luxe.com",
      phone: "+1-310-555-0124",
      company: "LUXE Real Estate",
      license: "BRE#02012346"
    },
    featured: true,
    priority: 8,
    tags: ["mediterranean", "oceanfront", "malibu", "beach", "luxury"]
  },
  {
    title: "The Glass Penthouse",
    description: "A crown jewel of metropolitan living, featuring 360-degree views of the cityscape and a private rooftop garden.",
    curatorNote: "The Glass Penthouse represents urban sophistication at its finest, offering unparalleled views and luxury amenities in the heart of the city.",
    price: 24000000,
    location: {
      address: "740 Park Avenue",
      city: "Manhattan",
      region: "New York",
      country: "United States",
      postalCode: "10021",
      coordinates: { lat: 40.7580, lng: -73.9855 },
      neighborhood: "Upper East Side"
    },
    specs: {
      bedrooms: 3,
      bathrooms: 4,
      sqft: 5200,
      lotSize: 0.5,
      yearBuilt: 2023,
      parking: 2,
      stories: 1
    },
    category: "Contemporary",
    type: "Penthouse",
    status: "Available",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLo0iM9A1r2959zfW7JlVKz9JiVRYU3y-zrNQjrM5SF1FOVdU01ggxzU1hMAA-3gzuIwKa15Btn5guvBY0vEjhUUt_6-UsO9F7gR_pLG-EWV1mrMcjJ16v67Duqx9HR1vD9Of2Ke8S240u-kfEgwnAP_lbAZA4XhRQKEfZ5rszuS7GdHVBtonfFLLhBVESyH4sEWj0J8h7_WPNsgV29luVLdT8ZdZ6iSgOXsTvQFNKQ9UCKaLN9CqB-vXHg63Pu8cW-6df9a8Qsr8",
        alt: "Interior of a luxury penthouse with double-height ceilings, floor-to-ceiling windows overlooking a city skyline at dusk, and curated designer furniture",
        layoutId: "glass-main",
        isMain: true,
        order: 0
      }
    ],
    amenities: ["360° Views", "Private Elevator", "Rooftop Terrace", "Smart Home", "Concierge"],
    features: ["Floor-to-ceiling windows", "Private elevator", "Rooftop garden", "Home automation", "Wine cellar"],
    nearby: [
      { name: "Central Park", distance: 0.3, type: "Park" },
      { name: "Metropolitan Museum", distance: 0.8, type: "Shopping" },
      { name: "Mount Sinai Hospital", distance: 1.2, type: "Hospital" }
    ],
    agent: {
      name: "Sarah Williams",
      email: "sarah@luxe.com",
      phone: "+1-212-555-0125",
      company: "LUXE Real Estate",
      license: "BRE#02012347"
    },
    featured: true,
    priority: 9,
    tags: ["penthouse", "manhattan", "city views", "luxury", "contemporary"]
  },
  {
    title: "Timber & Stone",
    description: "Nestled in the Aspen wilderness, this architectural masterpiece combines raw concrete with warm timber to create a harmonious blend of brutalist and natural elements.",
    curatorNote: "Timber & Stone showcases how brutalist architecture can embrace nature, creating a sanctuary that's both bold and serene.",
    price: 5250000,
    location: {
      address: "1000 Mountain View Road",
      city: "Aspen",
      region: "Colorado",
      country: "United States",
      postalCode: "81611",
      coordinates: { lat: 39.1911, lng: -106.8175 },
      neighborhood: "Red Mountain"
    },
    specs: {
      bedrooms: 5,
      bathrooms: 5,
      sqft: 8400,
      lotSize: 3.2,
      yearBuilt: 2020,
      parking: 3,
      stories: 3
    },
    category: "Classic",
    type: "House",
    status: "Available",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAM0omEYwrHKDAP7uXJweqZgzKLqestmWx2gNItCVYl1ebsVg_vZpPvfCaUEnNFYIXlorcnNobyNR3qjlFw4rd_IoqlvgyihNtZYPNB6giWKXobYNiFdAEpqCX28AhASkJ0h4Gb-NlTwWv1NbSYzLuE-856_XWgcqwoY86NgDlgJ1kyJddvHAfvp9-htr7hrxR1_Uy9TgMQCliZuOmoGjOQSG97Bf_ihAaz-lKqUB-OlCGnIsuh7y67xKzSmANlvZ5TsX4ctM1I1Rw",
        alt: "Brutalist architectural home made of raw concrete and warm timber, nestled in a redwood forest with soft dappled sunlight filtering through trees",
        layoutId: "timber-main",
        isMain: true,
        order: 0
      }
    ],
    amenities: ["Mountain Views", "Ski Access", "Wine Cellar", "Spa", "Guest House"],
    features: ["Floor-to-ceiling windows", "Stone fireplace", "Wine cellar", "Home gym", "Smart home"],
    nearby: [
      { name: "Aspen Mountain", distance: 2.1, type: "Transport" },
      { name: "Aspen Valley Hospital", distance: 4.5, type: "Hospital" },
      { name: "Aspen Golf Club", distance: 3.2, type: "Golf" }
    ],
    agent: {
      name: "David Thompson",
      email: "david@luxe.com",
      phone: "+1-970-555-0126",
      company: "LUXE Real Estate",
      license: "BRE#02012348"
    },
    featured: false,
    priority: 6,
    tags: ["aspen", "mountain", "brutalist", "contemporary", "luxury"]
  },
  {
    title: "The Zenith Penthouse",
    description: "Experience unparalleled luxury in the heart of Shibuya. This triplex penthouse features a 360-degree observatory and a private Zen garden.",
    curatorNote: "The Zenith Penthouse is where Japanese minimalism meets ultra-luxury, creating an urban sanctuary above the bustling city.",
    price: 34500000,
    location: {
      address: "1-2-3 Shibuya",
      city: "Tokyo",
      region: "Japan",
      country: "Japan",
      postalCode: "150-0002",
      coordinates: { lat: 35.6762, lng: 139.6503 },
      neighborhood: "Shibuya"
    },
    specs: {
      bedrooms: 6,
      bathrooms: 8,
      sqft: 12000,
      lotSize: 0.8,
      yearBuilt: 2023,
      parking: 4,
      stories: 3
    },
    category: "Modernist",
    type: "Penthouse",
    status: "Available",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHNYhk6orUmN4cxR-lcLzdBzRbxl6ByFeUfulVuL84Dtojc1OdGscvgjADeZGtnqkFIVVzDthZhj_FsV04LmoQtjP7xPfR2t3yz4aE_E8OoypITJaVB2qEJj72Apz5im2FPf8Os7mR-Ozen_RcgV9xHSqRCEvvZeybaxsOHwfVnlYnBgSnFLcXguWHnWpoHdH11JpHODkmBHhmnNY2FDoD33RVGuA4W505EUk7e9QsW6Na7L_95kBXDsFPnJ-2sSxljDJA023mQms",
        alt: "Ultra-luxury penthouse living room with double-height ceilings large velvet sofas and floor to ceiling windows showing a city skyline at night",
        layoutId: "zenith-main",
        isMain: true,
        order: 0
      }
    ],
    amenities: ["360° Observatory", "Zen Garden", "Private Elevator", "Smart Home", "Wine Cellar"],
    features: ["Floor-to-ceiling windows", "Private observatory", "Zen garden", "Home automation", "Wine cellar"],
    nearby: [
      { name: "Shibuya Crossing", distance: 0.1, type: "Transport" },
      { name: "Yoyogi Park", distance: 1.5, type: "Park" },
      { name: "Tokyo Medical Center", distance: 2.8, type: "Hospital" }
    ],
    agent: {
      name: "Yuki Tanaka",
      email: "yuki@luxe.com",
      phone: "+81-3-555-0127",
      company: "LUXE Real Estate Japan",
      license: "JRE#2023001"
    },
    featured: true,
    priority: 10,
    tags: ["tokyo", "penthouse", "zen", "luxury", "modernist"]
  },
  {
    title: "The Monolith",
    description: "A dramatic brutalist statement perched on the Big Sur coastline, offering breathtaking ocean views and architectural boldness.",
    curatorNote: "The Monolith is architectural poetry in concrete, where brutalist design meets the raw beauty of the California coastline.",
    price: 6750000,
    location: {
      address: "Highway 1, Mile 45",
      city: "Big Sur",
      region: "California",
      country: "United States",
      postalCode: "93920",
      coordinates: { lat: 36.2704, lng: -121.8081 },
      neighborhood: "Big Sur Coast"
    },
    specs: {
      bedrooms: 3,
      bathrooms: 4,
      sqft: 4200,
      lotSize: 5.0,
      yearBuilt: 2021,
      parking: 2,
      stories: 2
    },
    category: "Brutalist",
    type: "House",
    status: "Available",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAz4JzjD6g6Ei-IzVhHucekh56W66rK1aPl9jLHG6J1Ymq30ZEueT9r8HKc5KkVmLSEOUzdiNNhrey8NIKrBIICPqoyLX0rwZxyrRI8ywAUjgdFw0_W5Xs7RB61QY35gt8mWh0x_uX0qvZWYzT1-2n2PbqcBmojNBH7Ckm8K76nFR04B0WutuklzXEKzaAx7ZWiiDwAnDNlufDMg76yjbv8Dwzv1JcP8iIPNNkdLWtBkHIp0hLX-x6aVYwNiW6Dybgf-RrSXXqXq1c",
        alt: "Brutalist concrete architecture on a cliffside overlooking the ocean, dramatic cinematic lighting, monochrome tones",
        layoutId: "monolith-main",
        isMain: true,
        order: 0
      }
    ],
    amenities: ["Ocean Views", "Infinity Pool", "Art Studio", "Wine Cellar", "Smart Home"],
    features: ["Floor-to-ceiling windows", "Art studio", "Wine cellar", "Home automation", "Ocean views"],
    nearby: [
      { name: "Pfeiffer Big Sur State Park", distance: 3.5, type: "Park" },
      { name: "Point Sur Lighthouse", distance: 8.2, type: "Transport" },
      { name: "Carmel Valley", distance: 15.3, type: "Shopping" }
    ],
    agent: {
      name: "Jennifer Martinez",
      email: "jennifer@luxe.com",
      phone: "+1-831-555-0128",
      company: "LUXE Real Estate",
      license: "BRE#02012349"
    },
    featured: false,
    priority: 7,
    tags: ["big sur", "brutalist", "ocean", "contemporary", "luxury"]
  }
];

// Sample admin user
const adminUser = {
  name: "Admin User",
  email: "admin@luxe.com",
  password: "admin123",
  membershipType: "VIP",
  phone: "+1-555-0100"
};

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/luxe_real_estate');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Property.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Insert properties
    const insertedProperties = await Property.insertMany(properties);
    console.log(`Inserted ${insertedProperties.length} properties`);

    // Insert admin user
    const UserSchema = require('../models/User');
    const user = new UserSchema(adminUser);
    await user.save();
    console.log('Created admin user');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📧 Admin Login:');
    console.log('   Email: admin@luxe.com');
    console.log('   Password: admin123');
    console.log('\n🏠 Properties inserted:', insertedProperties.length);
    
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
};

// Run the seed function
seedDatabase();
