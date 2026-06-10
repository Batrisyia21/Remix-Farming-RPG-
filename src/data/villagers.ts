import { Villager } from "../types";

export const VILLAGERS: Villager[] = [
  {
    id: "v1",
    name: "Robin",
    personality: "Outgoing & Hardworking",
    description: "The local carpenter who runs the Mountain carpentry shop. She loves building new barns and coops for your farm.",
    schedule: {
      general: "8 AM: Mountain Carpentry Shop. 5 PM: Walking through the forest. 9 PM: In bed reading blueprints."
    },
    likes: ["Hardwood", "Spaghetti", "Goat Cheese"],
    dislikes: ["Stonetile", "Holly", "Clay"],
    emoji: "🪵",
    color: "from-amber-500 to-orange-700 font-bold",
    giftReactions: {
      loved: "This is fantastic wood-craft and quality! Thank you so much!",
      liked: "Ah, this will make a perfect addition to my collection. Thanks!",
      hated: "Wait, what am I supposed to do with this? Make charcoal?"
    }
  },
  {
    id: "v2",
    name: "Willy",
    personality: "Quiet & Salty",
    description: "A seasoned fisherman who grew up on the high seas. He runs the Fish Shop on the docks of the Beach.",
    schedule: {
      general: "6 AM: Fishing at Mountain Lake. 9 AM: Beach Fish Shop counter. 7 PM: Drinking at the Stardrop Saloon."
    },
    likes: ["Catfish", "Pumpkin", "Octopus", "Mead"],
    dislikes: ["Bread", "Copper Ore", "Stone"],
    emoji: "🎣",
    color: "from-sky-700 to-blue-900",
    giftReactions: {
      loved: "By the blue oceans, this is a legendary catch! Bless ye, lad!",
      liked: "A fine piece of the earth. Thank you, friend.",
      hated: "Tsh! This belongs back in the depths compiled with seaweed."
    }
  },
  {
    id: "v3",
    name: "Harvey",
    personality: "Kind, Worrywart & Scholarly",
    description: "The town doctor who runs the medical clinic. He is always researching seasonal wellness and keeping villagers healthy.",
    schedule: {
      general: "7 AM: Checking medical logs. 9 AM: Treating patients in the Clinic. 4 PM: Walking in the Town Square."
    },
    likes: ["Super Meal", "Truffle Oil", "Coffee", "Pickles"],
    dislikes: ["Coral", "Nautilus Shell", "Salmonberry", "Spice Berry"],
    emoji: "🩺",
    color: "from-emerald-600 to-teal-800",
    giftReactions: {
      loved: "This is incredibly healthy and invigorating! Excellent choices, farmer.",
      liked: "Oh, thank you. This will certainly help keep the stamina up.",
      hated: "This looks like a pathogen breeding ground! No, thank you."
    }
  },
  {
    id: "v4",
    name: "Penny",
    personality: "Shy, Gentle & Literary",
    description: "She tutors the local kids at the Library and lives with her mother Pam in a trailer. She loves cooking and books.",
    schedule: {
      general: "9 AM: Tutoring Leo & Vincent at Library. 2 PM: Reading under the big tree near the river. 6 PM: Cooking dinner."
    },
    likes: ["Melon", "Diamond", "Emerald", "Poppy", "Red Plate"],
    dislikes: ["Beer", "Wine", "Pale Ale", "Rabbit's Foot", "Stone"],
    emoji: "📚",
    color: "from-rose-400 to-amber-500",
    giftReactions: {
      loved: "Oh, are you sure? This is absolutely beautiful! Thank you so much.",
      liked: "This is really sweet of you. I'll read my book next to it.",
      hated: "Please take this away... it reminds me of PAM's late nights."
    }
  },
  {
    id: "v5",
    name: "Clint",
    personality: "Socially Anxious & Diligent",
    description: "The town blacksmith. He spends all day near the hot furnace, cracking geodes and dreaming of Emily.",
    schedule: {
      general: "9 AM: Blacksmith counter smelting iron. 4 PM: Looking around town near the Saloon. 7 PM: Stardrop Saloon."
    },
    likes: ["Gold Bar", "Amethyst", "Fiddlehead Risotto", "Omni Geode"],
    dislikes: ["Green Algae", "Holly", "Copper Ore"],
    emoji: "🔨",
    color: "from-zinc-500 to-slate-800",
    giftReactions: {
      loved: "Yes! The chemical purity of this mineral is unbelievable. Thank you!",
      liked: "That's quite pleasant. Better than coal, at least.",
      hated: "Did you just dig this up from the bottom of the compost bin?"
    }
  },
  {
    id: "v6",
    name: "Emily",
    personality: "Eccentric, Colorful & Spiritual",
    description: "An optimistic stylist who makes her own clothes and loves crystal meditation. She works evenings at the Saloon.",
    schedule: {
      general: "10 AM: Sewing at home. 3 PM: Walking in town showing off fabric. 4 PM: Working bar at Stardrop Saloon."
    },
    likes: ["Ruby", "Jade", "Aquamarine", "Survival Burger", "Cloth"],
    dislikes: ["Salmonberry", "Rice Pudding", "Salmon"],
    emoji: "🔮",
    color: "from-purple-500 to-indigo-700",
    giftReactions: {
      loved: "The vibrational energy radiating from this is pure light! I love it!",
      liked: "Oh! This has such a vibrant color. Thank you!",
      hated: "The aura of this item is highly disturbed. I can't accept it."
    }
  },
  {
    id: "v7",
    name: "Abigail",
    personality: "Adventurous, Rebellious & Edgy",
    description: "A free-spirited musician who loves playing flute in the rain, hanging out in the graveyard, and exploring the mines.",
    schedule: {
      general: "9 AM: Playing video games. 1 PM: Exploring Mountain Lake. 5 PM: Walking in graveyard. 8 PM: Practicing flute."
    },
    likes: ["Amethyst", "Pufferfish", "Chocolate Cake", "Spicy Eel", "Pumpkin"],
    dislikes: ["Clay", "Wild Horseradish", "Copper Ore"],
    emoji: "👾",
    color: "from-fuchsia-600 to-purple-950",
    giftReactions: {
      loved: "Hey, how'd you know I was hungry? This looks delicious! (Crunch)",
      liked: "Awesome! You've got great taste in treasures, farmer.",
      hated: "Gross... If this is a joke, it's not funny."
    }
  },
  {
    id: "v8",
    name: "Gus",
    personality: "Warm, Welcoming & Friendly",
    description: "The generous chef and owner of the Stardrop Saloon. He loves feeding the community and brewing custom coffee.",
    schedule: {
      general: "8 AM: Baking bread in Saloon kitchen. 12 PM: Open Saloon doors on the counter. 12 AM: Close tavern."
    },
    likes: ["Diamond", "Fish Taco", "Orange", "Escargot", "Triple Shot Espresso"],
    dislikes: ["Wild Horseradish", "Holly", "Clay"],
    emoji: "🍳",
    color: "from-amber-600 to-red-800",
    giftReactions: {
      loved: "A perfect ingredient! This deserves an honorary spot in my secret recipes!",
      liked: "Terrific! A hearty gift for a hearty host.",
      hated: "My restaurant has strict health codes. Please get this away!"
    }
  },
  {
    id: "v9",
    name: "Sebastian",
    personality: "Introverted, Moody & Techie",
    description: "A freelance programmer who lives in his basement bedroom. He loves riding his motorcycle and playing RPGs.",
    schedule: {
      general: "10 AM: Working on laptop coding database. 6 PM: Taking a walk near Mountain Lake. 9 PM: Smoking on the bridge."
    },
    likes: ["Frozen Tear", "Obsidian", "Pumpkin Soup", "Sashimi", "Void Egg"],
    dislikes: ["Egg", "Milk", "Clay", "Complete Breakfast"],
    emoji: "💻",
    color: "from-slate-700 to-violet-950",
    giftReactions: {
      loved: "Wow, this is really cool. It has such a dark, sleek design. Thanks.",
      liked: "Thanks, this is pretty solid. It'll fit on my desk.",
      hated: "Why would you buy this for me? I'm going back to my cave."
    }
  },
  {
    id: "v10",
    name: "Leah",
    personality: "Artistic, Passionate & Outdoorsy",
    description: "A talented sculptor and painter who moved to a small cabin in the forest to connect with nature and craft art.",
    schedule: {
      general: "9 AM: Painting on forest easel. 1 PM: Foraging for mushrooms in Cindersap Forest. 5 PM: Stardrop Saloon."
    },
    likes: ["Salad", "Goat Cheese", "Truffle", "Wine", "Driftwood"],
    dislikes: ["Bread", "Hashbrowns", "Pizza", "Cave Carrot"],
    emoji: "🎨",
    color: "from-lime-600 to-emerald-700",
    giftReactions: {
      loved: "Oh! This is highly organic and has a beautiful dynamic form! Splendid!",
      liked: "This is lovely. The forest provides everything we need.",
      hated: "This is completely artificial... did you make it in a factory?"
    }
  },
  {
    id: "v11",
    name: "Shane",
    personality: "Grumpy, Cynical but Tech-heart",
    description: "He is struggling with depression and spends most of his days restocking JojaMart shelves, and evenings at the saloon.",
    schedule: {
      general: "7 AM: Shuffling to JojaMart to stock shelf. 5 PM: Sitting at Stardrop Saloon counter. 11 PM: Sleep."
    },
    likes: ["Beer", "Pizza", "Pepper Poppers", "Hot Pepper"],
    dislikes: ["Quartz", "Pickles", "Sashimi", "Wild Horseradish"],
    emoji: "🐔",
    color: "from-blue-600 to-slate-800",
    giftReactions: {
      loved: "Wow, Pepper Poppers? You actually remembered! Thank you... seriously.",
      liked: "Thanks. This is pretty good to suppress the headache.",
      hated: "Can't you see I just want to be left alone? Take your garbage."
    }
  },
  {
    id: "v12",
    name: "Elliott",
    personality: "Romantic, Poetic & Florid",
    description: "An aspiring novelist who lives in a lonely cabin on the Beach. He enjoys writing epic poetry and combing for shells.",
    schedule: {
      general: "9 AM: Writing at desk. 1 PM: Pacing the sandy shoreline looking for inspiration. 6 PM: Sipping tea."
    },
    likes: ["Lobster", "Pomegranate", "Tom Kha Soup", "Duck Feather"],
    dislikes: ["Wild Horseradish", "Quartz", "Salmonberry"],
    emoji: "✍️",
    color: "from-amber-600 to-yellow-800",
    giftReactions: {
      loved: "Ah! What a marvelous gem of inspiration! This nourishes my classical poetic soul!",
      liked: "A beautiful token. My deepest gratitude, dear farmer.",
      hated: "This brings an abrupt end to my creative flow! Dreadful."
    }
  },
  {
    id: "v13",
    name: "Alex",
    personality: "Athletic & Confident",
    description: "A skilled sports enthusiast who dreams of becoming a professional Gridball player. He lives with his grandparents.",
    schedule: {
      general: "8 AM: Lifting weights in bedroom. 11 AM: Tossing ball in Town Square. 4 PM: Working out at Beach."
    },
    likes: ["Complete Breakfast", "Salmon Dinner", "Earth Crystal"],
    dislikes: ["Quartz", "Clay", "Wild Horseradish"],
    emoji: "🏈",
    color: "from-emerald-500 to-sky-600",
    giftReactions: {
      loved: "Oh, awesome! This high-protein snack is exactly what I need for my grind!",
      liked: "Sweet! Thanks, farmer. I'll add this to my training shelf.",
      hated: "No way. This has zero dietary value. Are you trying to crash my metabolism?"
    }
  },
  {
    id: "v14",
    name: "Maru",
    personality: "Inquisitive, Genius & Scientific",
    description: "The daughter of Demetrius and Robin. She loves working with robotics, building gizmos, and assisting Harvey at the Clinic.",
    schedule: {
      general: "9 AM: Operating telescope or soldering chips. 1 PM: Lab work at clinic. 6 PM: Looking at star charts."
    },
    likes: ["Battery Pack", "Diamond", "Gold Bar", "Iridium Bar", "Pepper Poppers", "Cauliflower"],
    dislikes: ["Holly", "Honey", "Pickles"],
    emoji: "🚀",
    color: "from-purple-600 to-pink-700",
    giftReactions: {
      loved: "This is a marvel of pure resource engineering! The electrical conductivity is perfect!",
      liked: "Oh wow, thanks! I can use this in my next machine prototype.",
      hated: "Does this look like functional hardware to you? It's trash."
    }
  },
  {
    id: "v15",
    name: "Linus",
    personality: "Hermit, Philosophical & Warm",
    description: "An outcast who lives in a wild tent near the Mountain mine entrance. He loves nature, wild foraging, and quiet fields.",
    schedule: {
      general: "6 AM: Watching sunrise in Forest. 10 AM: Sitting near Mountain campfire. 3 PM: Foraging wild items."
    },
    likes: ["Blueberry", "Yam", "Coconut", "Cactus Fruit", "Hazelnut"],
    dislikes: ["Stone", "Coal", "Trash", "Wood"],
    emoji: "⛺",
    color: "from-yellow-600 to-amber-800",
    giftReactions: {
      loved: "What a bountiful harvest from nature's lap! My heart is full, friend.",
      liked: "Thank you for thinking of me. Your kindness shines.",
      hated: "Are you mocking me? I may live in a tent, but I have dignity."
    }
  },
  {
    id: "v16",
    name: "Caroline",
    personality: "Polite & Neighborly",
    description: "Pierre's wife and mother to Abigail. She loves drinking tea in her private sunroom and gossiping with Jodi.",
    schedule: {
      general: "8 AM: Watering flowerpots. 11 AM: Grocery shopping Pierre's shop. 2 PM: Tea in her sunroom."
    },
    likes: ["Fish Taco", "Summer Spangle", "Tropical Curry"],
    dislikes: ["Salmonberry", "Quartz", "Wild Horseradish"],
    emoji: "🍵",
    color: "from-teal-500 to-emerald-600",
    giftReactions: {
      loved: "Oh, how delightful! This goes perfectly with my afternoon tea ritual.",
      liked: "Thank you, dear. That is very thoughtful of you.",
      hated: "It's... interesting, but I'll probably pass this to Pierre."
    }
  },
  {
    id: "v17",
    name: "Wizard",
    personality: "Mysterious & Cryptic",
    description: "M. Rasmodius lives in a mystical tower far in the west forest forest. He studies elemental spirits and void arts.",
    schedule: {
      general: "All Day: Inside Wizard Tower chanting spells, mixing potions, and communicating with cosmic dust."
    },
    likes: ["Void Essence", "Solar Essence", "Super Cucumber", "Purple Mushroom"],
    dislikes: ["Sardine", "Slime", "Chub"],
    emoji: "🧙",
    color: "from-indigo-700 to-purple-900",
    giftReactions: {
      loved: "The elemental spirits are singing! This contains strong galactic leyline energy!",
      liked: "A worthy ritual sacrifice. You progress in your elemental attunement.",
      hated: "You dare defile my sanctum with such primitive sludge?"
    }
  },
  {
    id: "v18",
    name: "Haley",
    personality: "Diva, Fashionable & Refined",
    description: "An elegant, trendy villager who loves photography and beach aesthetics. She is standoffish initially but warms up.",
    schedule: {
      general: "10 AM: Doing hair or makeup. 12 PM: Taking photos by the river. 4 PM: Dusting her camera gears."
    },
    likes: ["Coconut", "Sunflower", "Pink Cake", "Fruit Salad"],
    dislikes: ["Clay", "Wild Horseradish", "Prismatic Shard"],
    emoji: "📸",
    color: "from-pink-400 to-pink-600",
    giftReactions: {
      loved: "Oh my gosh! This is literally the prettiest thing ever! Thank you!",
      liked: "Oh, cute! This matches my background perfectly.",
      hated: "Ew! What is this smell? Are you trying to ruin my clothes?"
    }
  },
  {
    id: "v19",
    name: "Evelyn",
    personality: "Motherly, Sweet & Helpful",
    description: "The beloved town grandmother who loves baking cookies, planting town tulips, and taking care of George.",
    schedule: {
      general: "8 AM: Baking cookies. 11 AM: Watering Town Square garden beds. 3 PM: Sitting in her rocking chair."
    },
    likes: ["Beet", "Chocolate Cake", "Diamond", "Tulip", "Fairy Rose"],
    dislikes: ["Spicy Eel", "Salmonberry", "Quartz"],
    emoji: "👵",
    color: "from-yellow-500 to-rose-400",
    giftReactions: {
      loved: "Oh, my sweet child! What a gorgeous gift. You are such an angel!",
      liked: "Thank you, sweetheart. I'll show this to George right away.",
      hated: "Oh dear... my teeth are a bit too old for something like this."
    }
  },
  {
    id: "v20",
    name: "Lewis",
    personality: "Ambitious & Civic",
    description: "The long-standing Mayor of Pelican Town. He handles community development, shipping bin exports, and estate matters.",
    schedule: {
      general: "9 AM: Managing town documents. 12 PM: Collecting taxes. 4 PM: Walking around checking town fences."
    },
    likes: ["Autumn's Bounty", "Hot Pepper", "Glazed Yams", "Green Tea"],
    dislikes: ["Quartz", "Clay", "Wild Horseradish"],
    emoji: "🎩",
    color: "from-amber-700 to-red-900",
    giftReactions: {
      loved: "Magnificent! A true contribution to civic leadership. Thank you, farmer!",
      liked: "Excellent effort. This goes in my collection.",
      hated: "As Mayor, I must register an official complaint about this item."
    }
  }
];
