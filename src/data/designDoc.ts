export interface DesignCard {
  title: string;
  category: string;
  content: string;
  tags?: string[];
}

export const DESIGN_DOCS: DesignCard[] = [
  {
    title: "Project Vision & Pixel Art Styling",
    category: "Game Overview",
    content: `A top-down Retro 2D farming life RPG built from the ground up to operate with lightweight Pygame performance, a flexible SQLite memory schema, and AI-enriched conversational threads powered by Google's Gemini-3.5-flash.
    
**Esthetics & Display Modes**
- **Resolution**: Native 1280x720 scaling perfectly up to 1080p using standard pixel multiplication (32x32 tiles mapped to logical viewports).
- **Style**: Hand-crafted 16-bit tilesets utilizing a vibrant, warm color palette (e.g. customized Dracula/Pastel palettes) to convey physical coziness.
- **Orientation**: Standard orthographic top-down camera with a localized fluid camera lag (easing coefficients ~0.08) keeping the player central.`,
    tags: ["Pixel Art", "Pygame", "GDD"]
  },
  {
    title: "SQLite Database Architecture Schema",
    category: "Technical Design",
    content: `For lightweight data-management, we specify a local **SQLite database** file \`save_data.db\` containing structured matrices representing the state.

**Database Schemas (DML)**

1. \`game_state\` 
   - \`day INTEGER\`: Tracker 1 to 28.
   - \`season TEXT\`: PROGRESSIVE string Enum ['Spring', 'Summer', 'Fall', 'Winter'].
   - \`gold INTEGER\`: Player current purse funds tracking.
   - \`hour/minute INTEGER\`: Global clock variables.

2. \`inventory_items\`
   - \`slot_index INTEGER\`: Primary lookup key from index 0 to 23.
   - \`name TEXT\`: Registered string item identifier (e.g., 'Turnip Seed').
   - \`item_type TEXT\`: String item identifier (e.g., 'SEED', 'CROP').
   - \`qty INTEGER\`: Slot volume.

3. \`terrain_coordinates\`
   - \`col/row INTEGER\`: Grid index.
   - \`tilled/watered INTEGER\`: Binary flags representing tilling and watering.
   - \`crop_name TEXT\`: Reference link to crops registry catalog.
   - \`crop_age INTEGER\`: Daily increments metric.`,
    tags: ["SQLite", "Database", "Technical Design"]
  },
  {
    title: "AI Dialogue & NPC Memory System (Gemini API)",
    category: "AI Features",
    content: `By integrating the **Google Gemini API** (specifically \`gemini-3.5-flash\`), we entirely displace static canned dialogue matrices with contextual, reactive conversations.

**System Mechanics**
- **Dynamic Context Building**: Before sending a request to Gemini, the Express service loads the villager's profile, relationship level, historical conversation snippets, and standard world parameters (time of day, current weather, active quest state).
- **Prompt Isolation**: We enforce micro-constraints via \`systemInstruction\` parameter to ensure the output remains compact (max 3 sentences), highly thematic, and strictly in-character.
- **Reaction Processing**: If a player presents an item as a gift, we supply the item description and the villager's 'likes' lists into the LLM system to determine custom, emotionally logical dialogue. If the item is on their 'loved' list, friendship points increase significantly, and the model modifies its tone accordingly.`,
    tags: ["Gemini API", "AI Features", "Dialogue Engine"]
  },
  {
    title: "World Map Design (7 Core Regions)",
    category: "World Design",
    content: `The spatial universe is mapped into **7 distinct, connected orthographic screens**, each featuring individual collision arrays, flora/fauna, and seasonal variables:

1. **The Farm Area**: A 100x100 grid featuring fields to clear, till, water, and build structures on.
2. **Pelican Village**: The social heart of the community. Houses Willy's fish shop, local clinic, Pierre's market, wood carpentry, and saloon.
3. **Cindersap Forest**: To the south-west. Perfect for foraging wild mushrooms, felling oak trees, and visiting Leah's isolated cottage.
4. **The Mountain Pass**: North area. Contains Clint's forge, Robin's carpentry, and the mysterious cave entrance.
5. **The Mountain Lake**: A deep blue fresh-water basin near the mine entrance. Home to Catfish and Sturgeons.
6. **The Depths Mine**: A procedural stone-cracking dungeon containing progressive monster arrays, rock cracking, and ore resources.
7. **The Coastal Beach**: South area. Willy's fish shop sits directly on the wooden dock framework. Provides sea coral, shells, and tidal fish.`,
    tags: ["World Map", "Regions", "Level Design"]
  },
  {
    title: "Game Development Roadmap & Milestones",
    category: "Roadmap",
    content: `The delivery plan is structured into four progressive validation milestones:

### 🚀 Phase 1: MVP (Minimum Viable Product)
- Complete Pygame application loops and viewport grids.
- Implement vector player movement, collision detection, and tool usage.
- Core farming loop: Till soil, plant Turnips, water soil overlay, overnight age counter.
- Basic local Save system utilizing flat JSON backup logs.

### 🧪 Phase 2: Alpha (Community Hubs)
- Design and integrate the 7 regional maps and coordinates.
- Set up SQLite Database engine to track global coordinates and inventory lists.
- Deploy the basic NPC scheduling threads and collision bounding box triggers.
- Create item shopping triggers and gold logic algorithms.

### 🔮 Phase 3: Beta (AI & Minigames)
- Connect Google Gemini API endpoints inside Express proxy channels to drive conversational overlays.
- Construct the vertical Slider Physics Fishing minigame.
- Develop Mine block Durability routines and procedural staircase drops.
- Implement weather overlays: rain drop cycles, wind debris, and snow grids.

### 🌟 Phase 4: Full Release (Polish & Polish)
- Implement animated sprites files and audio mixing.
- Balance economics (seed pricing vs crop yield).
- Polish the global HUD display overlays and UI menus.
- Build executable standalones for Windows, MacOS, and Linux.`,
    tags: ["Roadmap", "Milestones", "Agile Plan"]
  }
];
