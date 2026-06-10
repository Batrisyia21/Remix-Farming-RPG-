import { PygameScript } from "../types";

export const PYGAME_SCRIPTS: PygameScript[] = [
  {
    filename: "main.py",
    description: "The primary entry point of the Pygame simulation. Manages the main game loop, frame rate capping (60 FPS), game state transitions, system clock cycles, dynamic seasonal weather overlays, and root coordinate translations.",
    code: `import pygame
import sys
from player import Player
from farm import Farm
from npc import NPCManager
from inventory import Inventory
from weather import WeatherSystem
from save_manager import SaveManager
from quest import QuestSystem
from economy import Economy

# Initialize Pygame core clock and display context
pygame.init()
pygame.mixer.init()

SCREEN_WIDTH = 1280
SCREEN_HEIGHT = 720
GRID_SIZE = 32  # 32x32 pixel layout

screen = pygame.display.set_mode((SCREEN_WIDTH, SCREEN_HEIGHT))
pygame.display.set_caption("Farming RPG life Simulation")
clock = pygame.time.Clock()

class Game:
    def __init__(self):
        self.state = "MENU" # MENU, PLAYING, INVENTORY, DIALOGUE, SHOP, MAP
        self.economy = Economy()
        self.inventory = Inventory()
        self.quest_system = QuestSystem()
        
        # Instantiate spatial structures
        self.player = Player(GRID_SIZE * 10, GRID_SIZE * 10)
        self.farm = Farm(GRID_SIZE)
        self.weather_system = WeatherSystem()
        self.npc_manager = NPCManager(GRID_SIZE)
        self.save_manager = SaveManager(self)
        
        # Game Time Cycle Variables
        self.hour = 6
        self.minute = 0
        self.day = 1
        self.season_index = 0
        self.seasons = ["Spring", "Summer", "Fall", "Winter"]
        self.tick_timer = 0
        self.camera_offset = pygame.math.Vector2(0, 0)

    def join_time_cycle(self, dt):
        """Ticks game minutes, hours, and triggers seasonal progressions."""
        self.tick_timer += dt
        if self.tick_timer >= 1000:  # 1 real-world second = 10 game minutes
            self.tick_timer = 0
            self.minute += 10
            if self.minute >= 60:
                self.minute = 0
                self.hour += 1
                if self.hour >= 24:
                    self.hour = 6 # Wake up at 6 AM
                    self.day += 1
                    # Trigger crop aging overnight
                    self.farm.process_overnight_growth(self.weather_system.current_weather)
                    if self.day > 28: # Stardew 28-day seasons
                        self.day = 1
                        self.season_index = (self.season_index + 1) % 4
                        print(f"Season transitioned to: {self.seasons[self.season_index]}")

    def update(self, dt):
        if self.state == "PLAYING":
            self.join_time_cycle(dt)
            self.player.update(dt, self.farm)
            self.npc_manager.update(dt)
            self.weather_system.update(dt)
            
            # Align camera offset behind the player avatar
            self.camera_offset.x = self.player.pos.x - SCREEN_WIDTH / 2
            self.camera_offset.y = self.player.pos.y - SCREEN_HEIGHT / 2

    def draw(self):
        screen.fill((40, 42, 54))  # Dracula themes background

        if self.state == "MENU":
            self.draw_main_menu()
        elif self.state in ["PLAYING", "INVENTORY", "DIALOGUE", "SHOP", "MAP"]:
            # Render isometric background and grid matrix
            self.farm.draw(screen, self.camera_offset)
            self.npc_manager.draw(screen, self.camera_offset)
            self.player.draw(screen, self.camera_offset)
            
            # Draw Weather Particles (Rain, Snow)
            self.weather_system.draw(screen)
            
            # Draw HUD
            self.draw_hud()
            
            # State overlays
            if self.state == "INVENTORY":
                self.inventory.draw_screen(screen)
            elif self.state == "DIALOGUE":
                self.npc_manager.draw_dialogue_ui(screen)
            elif self.state == "SHOP":
                self.economy.draw_shop_ui(screen, self.inventory)
            elif self.state == "MAP":
                self.draw_world_map()

        pygame.display.flip()

    def draw_main_menu(self):
        font = pygame.font.SysFont("comicsansms", 48)
        title_text = font.render("FARMING SIMULATOR RPG", True, (255, 255, 255))
        screen.blit(title_text, (SCREEN_WIDTH//2 - title_text.get_width()//2, 150))
        
        sm_font = pygame.font.SysFont("comicsansms", 24)
        play_text = sm_font.render("Press ENTER to Begin Life on the Farm", True, (241, 250, 187))
        screen.blit(play_text, (SCREEN_WIDTH//2 - play_text.get_width()//2, 350))

    def draw_hud(self):
        # Draw Gold, Weather, Time, and Inventory Bar
        font = pygame.font.SysFont("monospace", 16)
        time_str = f"Day {self.day} - {self.seasons[self.season_index]} | {self.hour:02d}:{self.minute:02d}"
        weather_str = f"Weather: {self.weather_system.current_weather.upper()}"
        gold_str = f"Gold: {self.economy.gold}G"
        
        t_text = font.render(time_str, True, (255, 255, 255))
        w_text = font.render(weather_str, True, (139, 233, 253))
        g_text = font.render(gold_str, True, (241, 250, 140))
        
        screen.blit(t_text, (20, 20))
        screen.blit(w_text, (20, 45))
        screen.blit(g_text, (20, 70))
        
        # Bottom Hotbar container
        self.inventory.draw_hud_bar(screen)

    def handle_events(self):
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                self.save_manager.export_sqlite()
                pygame.quit()
                sys.exit()
                
            elif event.type == pygame.KEYDOWN:
                if self.state == "MENU" and event.key == pygame.K_RETURN:
                    self.state = "PLAYING"
                elif event.key == pygame.K_i:
                    if self.state == "PLAYING":
                        self.state = "INVENTORY"
                    elif self.state == "INVENTORY":
                        self.state = "PLAYING"
                elif event.key == pygame.K_m:
                    if self.state == "PLAYING":
                        self.state = "MAP"
                    elif self.state == "MAP":
                        self.state = "PLAYING"
                elif event.key == pygame.K_ESCAPE:
                    self.state = "PLAYING"
                else:
                    # Pass events down to player or HUD UI structures
                    if self.state == "PLAYING":
                        self.player.handle_keys(event, self.farm, self.inventory)
                    elif self.state == "INVENTORY":
                        self.inventory.handle_keys(event)

if __name__ == "__main__":
    game = Game()
    while True:
        dt = clock.tick(60)  # Maintain 60 frames per second
        game.handle_events()
        game.update(dt)
        game.draw()
`
  },
  {
    filename: "player.py",
    description: "Determines physical coordinates, grid tilling bounds, collision response arrays, active tools usage, and direction facing sprites for physical interactions.",
    code: `import pygame

class Player(pygame.sprite.Sprite):
    def __init__(self, x, y):
        super().__init__()
        self.pos = pygame.math.Vector2(x, y)
        self.speed = 0.25 # Pixel translation rate per microsecond
        self.facing = "DOWN" # UP, DOWN, LEFT, RIGHT
        self.active_tool_index = 0
        
        # Physical dimensional bounding rect
        self.rect = pygame.Rect(self.pos.x, self.pos.y, 24, 32)
        
    def update(self, dt, farm):
        # Read user directional controls
        keys = pygame.key.get_pressed()
        move_dir = pygame.math.Vector2(0, 0)
        
        if keys[pygame.K_w] or keys[pygame.K_UP]:
            move_dir.y = -1
            self.facing = "UP"
        elif keys[pygame.K_s] or keys[pygame.K_DOWN]:
            move_dir.y = 1
            self.facing = "DOWN"
            
        if keys[pygame.K_a] or keys[pygame.K_LEFT]:
            move_dir.x = -1
            self.facing = "LEFT"
        elif keys[pygame.K_d] or keys[pygame.K_RIGHT]:
            move_dir.x = 1
            self.facing = "RIGHT"
            
        if move_dir.length() > 0:
            move_dir = move_dir.normalize()
            new_pos = self.pos + move_dir * self.speed * dt
            # Perform bounding collisions map check before updating coordinate positions
            if not self.check_collisions(new_pos):
                self.pos = new_pos
                self.rect.topleft = (int(self.pos.x), int(self.pos.y))

    def check_collisions(self, next_pos):
        # Mock border boundaries in RPG map design
        if next_pos.x < 0 or next_pos.x > 3200 or next_pos.y < 0 or next_pos.y > 3200:
            return True
        return False

    def handle_keys(self, event, farm, inventory):
        """Responds to actionable events like tool swinging, seed watering, and woodcutting."""
        if event.key == pygame.K_SPACE:
            # Locate active coordinate target grid tile
            target_tile_col = int((self.pos.x + 12) // 32)
            target_tile_row = int((self.pos.y + 40) // 32) # Look slightly downward
            
            active_item = inventory.get_selected_item()
            if not active_item:
                print("Your hands are empty!")
                return
                
            tool_type = active_item.get("type", "")
            
            if tool_type == "HOE":
                farm.till_soil(target_tile_col, target_tile_row)
            elif tool_type == "WATERING_CAN":
                farm.water_soil(target_tile_col, target_tile_row)
            elif tool_type == "SEED":
                farm.plant_crop(target_tile_col, target_tile_row, active_item["crop_name"])
                # Decrement seed count
                inventory.consume_active_item()
            elif tool_type == "SICKLE":
                harvested_item = farm.harvest_crop(target_tile_col, target_tile_row)
                if harvested_item:
                    inventory.add_item({"name": harvested_item, "type": "CROP", "qty": 1})

    def draw(self, screen, camera_offset):
        # Translate actual coordinates into camera coordinates
        draw_x = int(self.pos.x - camera_offset.x)
        draw_y = int(self.pos.y - camera_offset.y)
        
        # Beautiful visual representation of player sprite (Dracula Cyan)
        pygame.draw.rect(screen, (80, 250, 123), (draw_x, draw_y, 24, 32))
        
        # Overlay facing orientation indicator indicator (Nose/Pointer tag)
        if self.facing == "UP":
            pygame.draw.circle(screen, (255, 85, 85), (draw_x + 12, draw_y + 4), 3)
        elif self.facing == "DOWN":
            pygame.draw.circle(screen, (255, 85, 85), (draw_x + 12, draw_y + 28), 3)
        elif self.facing == "LEFT":
            pygame.draw.circle(screen, (255, 85, 85), (draw_x + 4, draw_y + 16), 3)
        elif self.facing == "RIGHT":
            pygame.draw.circle(screen, (255, 85, 85), (draw_x + 20, draw_y + 16), 3)
`
  },
  {
    filename: "farm.py",
    description: "Determines coordinates for tilled soil, watered fields, crop age mechanics, and seed growth indexes.",
    code: `import pygame

class CropData:
    CROP_TEMPLATES = {
        "Turnip": {"growth_days": 4, "value": 35, "color": (255, 255, 255)},
        "Potato": {"growth_days": 6, "value": 80, "color": (210, 180, 140)},
        "Tomato": {"growth_days": 8, "value": 150, "color": (255, 100, 100)},
        "Starfruit": {"growth_days": 13, "value": 750, "color": (241, 250, 140)}
    }

class Farm:
    def __init__(self, grid_size):
        self.grid_size = grid_size
        self.terrain = {}  # key: (col, row), value: {"tilled": bool, "watered": bool, "crop": dict}

    def till_soil(self, col, row):
        tile_key = (col, row)
        if tile_key not in self.terrain:
            self.terrain[tile_key] = {"tilled": True, "watered": False, "crop": None}
        else:
            self.terrain[tile_key]["tilled"] = True
        print(f"Soil tilled at grid tile structural matrix coordinate: {col}, {row}")

    def water_soil(self, col, row):
        tile_key = (col, row)
        if tile_key in self.terrain and self.terrain[tile_key]["tilled"]:
            self.terrain[tile_key]["watered"] = True
            print(f"Soil watered at: {col}, {row}")

    def plant_crop(self, col, row, crop_name):
        tile_key = (col, row)
        if tile_key in self.terrain and self.terrain[tile_key]["tilled"]:
            if self.terrain[tile_key]["crop"] is None:
                if crop_name in CropData.CROP_TEMPLATES:
                    self.terrain[tile_key]["crop"] = {
                        "name": crop_name,
                        "age": 0,
                        "growth_days": CropData.CROP_TEMPLATES[crop_name]["growth_days"]
                    }
                    print(f"Planted {crop_name} seed at: {col}, {row}")

    def harvest_crop(self, col, row):
        tile_key = (col, row)
        if tile_key in self.terrain and self.terrain[tile_key]["crop"]:
            crop = self.terrain[tile_key]["crop"]
            # Check crop maturity index before reaping
            if crop["age"] >= crop["growth_days"]:
                harvested_crop_name = crop["name"]
                self.terrain[tile_key]["crop"] = None
                self.terrain[tile_key]["watered"] = False
                print(f"Harvested delicious mature {harvested_crop_name} at: {col}, {row}!")
                return harvested_crop_name
        return None

    def process_overnight_growth(self, weather):
        """Ages all active crops by one day if watered. Clears water state for tomorrow's sunrise."""
        for coordinates, tile in self.terrain.items():
            # If it's rainy, self-water tilled blocks
            if weather in ["rain", "storm"] and tile["tilled"]:
                tile["watered"] = True
                
            if tile["watered"] and tile["crop"]:
                tile["crop"]["age"] += 1
                # Cap plant growth cycle inside code
                if tile["crop"]["age"] > tile["crop"]["growth_days"]:
                    tile["crop"]["age"] = tile["crop"]["growth_days"]
            
            # Reset water states unless it continues raining tomorrow
            tile["watered"] = False

    def draw(self, screen, camera_offset):
        # Render our grid coordinates tile maps bounding arrays
        for (col, row), tile in self.terrain.items():
            draw_x = col * self.grid_size - int(camera_offset.x)
            draw_y = row * self.grid_size - int(camera_offset.y)
            
            # Draw ground block base
            if tile["tilled"]:
                soil_color = (108, 66, 17) if not tile["watered"] else (66, 38, 5)
                pygame.draw.rect(screen, soil_color, (draw_x, draw_y, 30, 30))
                pygame.draw.rect(screen, (139, 90, 43), (draw_x, draw_y, 30, 30), 1) # Soil borders
                
            # If a crop has been planted inside coordinate arrays
            if tile["crop"]:
                crop = tile["crop"]
                pct_grown = crop["age"] / crop["growth_days"]
                crop_color = CropData.CROP_TEMPLATES[crop["name"]]["color"]
                
                # Draw seed / sprout / mature shape according to growth fraction
                if pct_grown >= 1.0:
                    # Fully grown, draw large pixel cluster
                    pygame.draw.circle(screen, crop_color, (draw_x + 15, draw_y + 15), 10)
                    pygame.draw.rect(screen, (80, 250, 123), (draw_x + 12, draw_y + 5, 6, 4)) # Leaf top
                elif pct_grown >= 0.5:
                    # Sprout phase
                    pygame.draw.circle(screen, (139, 195, 74), (draw_x + 15, draw_y + 18), 6)
                    pygame.draw.line(screen, (139, 195, 74), (draw_x+15, draw_y+15), (draw_x+15, draw_y+24), 2)
                else:
                    # Tiny seedling sprout
                    pygame.draw.line(screen, (139, 195, 74), (draw_x+15, draw_y+20), (draw_x+15, draw_y+25), 2)
                    pygame.draw.circle(screen, (139, 195, 74), (draw_x + 15, draw_y + 20), 3)
`
  },
  {
    filename: "npc.py",
    description: "Operates villager profiles, standard coordinate schedule grids, spatial interaction vectors, and local dialog boxes.",
    code: `import pygame
import math

class Villager:
    def __init__(self, name, x, y, personality):
        self.name = name
        self.pos = pygame.math.Vector2(x, y)
        self.origin = pygame.math.Vector2(x, y)
        self.personality = personality
        self.target_destination = None
        self.friendship = 0
        self.wander_timer = 0

    def update(self, dt):
        """Handles simple daily schedules using coordinate translations."""
        self.wander_timer += dt
        if self.wander_timer >= 3000: # Every 3 seconds, stroll lightly
            self.wander_timer = 0
            angle = pygame.math.Vector2(1, 0).rotate(hash(self.name) % 360)
            self.pos = self.origin + angle * 16

    def draw(self, screen, camera_offset):
        draw_x = int(self.pos.x - camera_offset.x)
        draw_y = int(self.pos.y - camera_offset.y)
        
        # Red-purple visual skin representing NPCs
        pygame.draw.rect(screen, (189, 147, 249), (draw_x, draw_y, 24, 32))
        
        font = pygame.font.SysFont("monospace", 10)
        lbl = font.render(self.name, True, (255, 255, 255))
        screen.blit(lbl, (draw_x - lbl.get_width()//2 + 12, draw_y - 12))

class NPCManager:
    def __init__(self, grid_size):
        self.grid_size = grid_size
        self.villagers = {
            "Robin": Villager("Robin", grid_size * 25, grid_size * 8, "Carpenter, Extrovert"),
            "Willy": Villager("Willy", grid_size * 40, grid_size * 35, "Quiet Fisherman"),
            "Harvey": Villager("Harvey", grid_size * 12, grid_size * 18, "Doctor"),
            "Abigail": Villager("Abigail", grid_size * 8, grid_size * 15, "Adventurous Goth")
        }
        self.active_talking_partner = None

    def update(self, dt):
        for npc in self.villagers.values():
            npc.update(dt)

    def draw(self, screen, camera_offset):
        for npc in self.villagers.values():
            npc.draw(screen, camera_offset)

    def trigger_interaction(self, player_pos):
        """Identifies any adjacent NPC within conversational radius (48px)."""
        player_vec = pygame.math.Vector2(player_pos.x, player_pos.y)
        for npc in self.villagers.values():
            npc_vec = pygame.math.Vector2(npc.pos.x, npc.pos.y)
            if player_vec.distance_to(npc_vec) <= 48:
                self.active_talking_partner = npc
                return npc
        return None

    def draw_dialogue_ui(self, screen):
        if not self.active_talking_partner:
            return
            
        # Draw a beautiful dark prompt tray
        width, height = 800, 150
        box_x = (screen.get_width() - width) // 2
        box_y = screen.get_height() - height - 40
        
        pygame.draw.rect(screen, (40, 42, 54), (box_x, box_y, width, height))
        pygame.draw.rect(screen, (139, 90, 43), (box_x, box_y, width, height), 4) # Wooden framework
        
        # Name sign
        font = pygame.font.SysFont("comicsansms", 20)
        title = font.render(f" {self.active_talking_partner.name} ", True, (241, 250, 140))
        screen.blit(title, (box_x + 20, box_y - 15))
        
        # Dialogue string
        txt_font = pygame.font.SysFont("monospace", 16)
        dialogue_text = f"Hey there! Ready to cultivate the fields today? (Friendship status: {self.active_talking_partner.friendship} pts)"
        render_line = txt_font.render(dialogue_text, True, (248, 248, 242))
        screen.blit(render_line, (box_x + 30, box_y + 45))
        
        opt_line = txt_font.render("Press [G] to give item, [ENTER] to exit conversation", True, (139, 233, 253))
        screen.blit(opt_line, (box_x + 30, box_y + 100))
`
  },
  {
    filename: "inventory.py",
    description: "Allocates items across a modular array list structure. Manages quantities, selections, and consumption of active supplies.",
    code: `import pygame

class Inventory:
    def __init__(self):
        # Maximum slot rows in standard inventory screen design
        self.capacity = 24
        self.hotbar_capacity = 8
        self.selected_slot = 0
        
        # Initialize with farming essentials
        self.slots = [
            {"name": "Hoe", "type": "HOE", "qty": 1},
            {"name": "Water Can", "type": "WATERING_CAN", "qty": 1},
            {"name": "Reaping Sickle", "type": "SICKLE", "qty": 1},
            {"name": "Turnip Seed", "type": "SEED", "crop_name": "Turnip", "qty": 10},
            {"name": "Potato Seed", "type": "SEED", "crop_name": "Potato", "qty": 5},
            {"name": "Starfruit Seed", "type": "SEED", "crop_name": "Starfruit", "qty": 3},
            {"name": "Juicy Melon", "type": "CROP", "qty": 1}
        ]
        
        # Hydrate array size with blank descriptors to complete matrix bounds
        while len(self.slots) < self.capacity:
            self.slots.append(None)

    def add_item(self, item_dict):
        """Inserts item descriptor or scales volume if key duplicate exists."""
        # Find matches for stackable contents
        for i in range(len(self.slots)):
            slot = self.slots[i]
            if slot and slot["name"] == item_dict["name"]:
                slot["qty"] += item_dict["qty"]
                print(f"Added Stack: {item_dict['name']} now volume: {slot['qty']}")
                return True
                
        # Fill blank space
        for i in range(len(self.slots)):
            if self.slots[i] is None:
                self.slots[i] = item_dict.copy()
                print(f"Added item {item_dict['name']} to item inventory slot index {i}.")
                return True
        return False

    def get_selected_item(self):
        if self.selected_slot < len(self.slots):
            return self.slots[self.selected_slot]
        return None

    def consume_active_item(self):
        slot = self.slots[self.selected_slot]
        if slot:
            slot["qty"] -= 1
            if slot["qty"] <= 0:
                self.slots[self.selected_slot] = None

    def handle_keys(self, event):
        """Responds to numeral selection lists or sorting calls inside panel overlay."""
        if event.key == pygame.K_1: self.selected_slot = 0
        elif event.key == pygame.K_2: self.selected_slot = 1
        elif event.key == pygame.K_3: self.selected_slot = 2
        elif event.key == pygame.K_4: self.selected_slot = 3
        elif event.key == pygame.K_5: self.selected_slot = 4
        elif event.key == pygame.K_6: self.selected_slot = 5
        elif event.key == pygame.K_7: self.selected_slot = 6
        elif event.key == pygame.K_8: self.selected_slot = 7

    def draw_hud_bar(self, screen):
        """Renders bottom active select equipment bar (The Hotbar)."""
        hb_width = 8 * 64
        hb_start_x = (screen.get_width() - hb_width) // 2
        hb_start_y = screen.get_height() - 72
        
        for idx in range(self.hotbar_capacity):
            box_x = hb_start_x + idx * 64
            # Draw standard status outline or highlight selected active slot index
            border_color = (255, 184, 108) if idx == self.selected_slot else (68, 71, 90)
            pygame.draw.rect(screen, (40, 42, 54), (box_x, hb_start_y, 60, 60))
            pygame.draw.rect(screen, border_color, (box_x, hb_start_y, 60, 60), 3)
            
            # Draw hot key label
            font = pygame.font.SysFont("monospace", 10)
            lbl = font.render(str(idx + 1), True, (98, 114, 164))
            screen.blit(lbl, (box_x + 4, hb_start_y + 4))
            
            # Show item thumbnail profile
            item = self.slots[idx]
            if item:
                item_lbl = font.render(item["name"][:9], True, (255, 255, 255))
                qty_lbl = font.render(f"x{item['qty']}", True, (80, 250, 123))
                screen.blit(item_lbl, (box_x + 4, hb_start_y + 25))
                screen.blit(qty_lbl, (box_x + 35, hb_start_y + 45))

    def draw_screen(self, screen):
        """An opaque visual grid matrix overlay representing expanded inventory pouch (24 items)."""
        overlay = pygame.Surface((screen.get_width(), screen.get_height()), pygame.SRCALPHA)
        overlay.fill((0, 0, 0, 180)) # Dark tint back layer
        screen.blit(overlay, (0, 0))
        
        panel_w, panel_h = 600, 400
        px = (screen.get_width() - panel_w) // 2
        py = (screen.get_height() - panel_h) // 2
        
        pygame.draw.rect(screen, (40, 42, 54), (px, py, panel_w, panel_h))
        pygame.draw.rect(screen, (255, 184, 108), (px, py, panel_w, panel_h), 4)
        
        # Render Title text
        font = pygame.font.SysFont("comicsansms", 22)
        title = font.render(" - MAIN INVENTORY BAGS - ", True, (255, 255, 255))
        screen.blit(title, (px + panel_w//2 - title.get_width()//2, py + 20))
        
        # Render inventory slots layout grid
        slot_font = pygame.font.SysFont("monospace", 10)
        for r in range(3):
            for c in range(8):
                idx = r * 8 + c
                box_x = px + 40 + c * 65
                box_y = py + 80 + r * 70
                
                border_color = (241, 250, 140) if idx == self.selected_slot else (98, 114, 164)
                pygame.draw.rect(screen, (98, 114, 164, 50), (box_x, box_y, 55, 55))
                pygame.draw.rect(screen, border_color, (box_x, box_y, 55, 55), 2)
                
                item = self.slots[idx]
                if item:
                    # Draw item labels
                    text_line = slot_font.render(item["name"][:8], True, (255, 255, 255))
                    volume_line = slot_font.render(f"x{item['qty']}", True, (80, 250, 123))
                    screen.blit(text_line, (box_x + 4, box_y + 15))
                    screen.blit(volume_line, (box_x + 4, box_y + 35))
`
  },
  {
    filename: "crafting.py",
    description: "Evaluates material crafting requirements, resource inventories logic, and generates functional items.",
    code: `import pygame

class CraftingRecipe:
    RECIPES = {
        "Sturdy Wooden Torch": {
            "inputs": {"Wood": 2, "Sap": 1},
            "output": {"name": "Sturdy Torch", "type": "CONSUMABLE", "qty": 1}
        },
        "Decorative Wooden Fence": {
            "inputs": {"Wood": 10},
            "output": {"name": "Wood Fence Piece", "type": "BUILDING_BLOCK", "qty": 4}
        },
        "Solid Stone Path": {
            "inputs": {"Stone": 4},
            "output": {"name": "Cobble Cobble", "type": "BUILDING_BLOCK", "qty": 2}
        },
        "Elite Field Fertilizer": {
            "inputs": {"Sap": 5, "Silver Ore": 1},
            "output": {"name": "Speedy Grow Max", "type": "FERTILIZER", "qty": 1}
        }
    }

class CraftingSystem:
    def __init__(self):
        pass
        
    def perform_craft(self, recipe_name, player_inventory):
        """Validates stock volume inputs, consumes active resources, and structures crafted items."""
        if recipe_name not in CraftingRecipe.RECIPES:
            return False, "This formula blueprint does not exist in the catalog."
            
        recipe = CraftingRecipe.RECIPES[recipe_name]
        requirements = recipe["inputs"]
        
        # Verify complete inventory stock volumes
        for material_item, min_qty in requirements.items():
            current_volume = 0
            for slot in player_inventory.slots:
                if slot and slot["name"] == material_item:
                    current_volume += slot["qty"]
                    
            if current_volume < min_qty:
                return False, f"Missing required items: {material_item} need {min_qty} but own only {current_volume}."

        # Consume raw materials
        for material_item, min_qty in requirements.items():
            qty_remaining_to_deduct = min_qty
            for idx in range(len(player_inventory.slots)):
                slot = player_inventory.slots[idx]
                if slot and slot["name"] == material_item:
                    if slot["qty"] >= qty_remaining_to_deduct:
                        slot["qty"] -= qty_remaining_to_deduct
                        qty_remaining_to_deduct = 0
                    else:
                        qty_remaining_to_deduct -= slot["qty"]
                        player_inventory.slots[idx] = None
                        
                if qty_remaining_to_deduct <= 0:
                    break
                    
        # Clean null values
        for idx in range(len(player_inventory.slots)):
            slot = player_inventory.slots[idx]
            if slot and slot["qty"] <= 0:
                player_inventory.slots[idx] = None
                
        # Deliver generated active item
        crafted_item = recipe["output"]
        player_inventory.add_item(crafted_item)
        print(f"Crafting successful! Created item: {crafted_item['name']} x{crafted_item['qty']}")
        return True, f"Successfully created: {crafted_item['name']}"
`
  },
  {
    filename: "fishing.py",
    description: "Determines physical vertical coordinates, slider acceleration, fish vertical vectors, and catches calculations for the active fishing minigame.",
    code: `import pygame
import random

class FishingGame:
    def __init__(self):
        self.bar_y = 300.0
        self.bar_y_velocity = 0.0
        self.fish_y = 200.0
        self.fish_target_y = 200.0
        self.fish_wander_timer = 0
        self.progress = 0.0 # Catch multiplier: Complete when progress = 100
        self.is_active = False

    def trigger_mini_game(self):
        self.bar_y = 300.0
        self.bar_y_velocity = 0.0
        self.fish_y = 200.0
        self.fish_target_y = 200.0
        self.progress = 15.0 # Start with headstart margin
        self.is_active = True

    def update(self, dt):
        if not self.is_active:
            return
            
        # 1. Physics Engine: Push slider bar up using gravitational decay keys
        keys = pygame.key.get_pressed()
        if keys[pygame.K_SPACE]:
            self.bar_y_velocity -= 0.65 # Boost up vector
        else:
            self.bar_y_velocity += 0.45 # Pull downward gravitationally
            
        # Velocity ceiling constraints
        self.bar_y_velocity = max(-12, min(12, self.bar_y_velocity))
        self.bar_y += self.bar_y_velocity
        
        # Bounding wall friction checks (Height container = 400px, Slider element height = 80px)
        if self.bar_y < 100:
            self.bar_y = 100
            self.bar_y_velocity = 0
        elif self.bar_y > 420:
            self.bar_y = 420
            self.bar_y_velocity = 0

        # 2. Simulate AI Fish erratic vector shifts
        self.fish_wander_timer += dt
        if self.fish_wander_timer >= 1200:
            self.fish_wander_timer = 0
            self.fish_target_y = random.uniform(100, 480)
            
        # Slow glide translation of fish profile block
        self.fish_y += (self.fish_target_y - self.fish_y) * 0.075
        
        # 3. Assess alignment intervals (Fish is caught when inside the 80px green bar boundary)
        is_overlapping = (self.fish_y >= self.bar_y) and (self.fish_y <= self.bar_y + 80)
        if is_overlapping:
            self.progress += 0.25 * (dt / 16) # Scale catch progress
        else:
            self.progress -= 0.15 * (dt / 16) # Bleed progress from slot
            
        self.progress = max(0.0, self.progress)
        if self.progress >= 100.0:
            self.is_active = False
            print("Excellent tackle! You caught the Golden Carp!")
            return "Carp"
        elif self.progress <= 0.0:
            self.is_active = False
            print("The crafty fish snapped the line and swam away...")
            return None

    def draw_screen(self, screen):
        """Renders vertical mini-game tray side overlay in style of Stardew's gauge."""
        # Visual window bounding frames
        wx, wy, ww, wh = 500, 80, 80, 450
        pygame.draw.rect(screen, (40, 42, 54), (wx, wy, ww, wh))
        pygame.draw.rect(screen, (98, 114, 164), (wx, wy, ww, wh), 4) # Box borders
        
        # Draw target tracking background slot
        pygame.draw.line(screen, (68, 71, 90), (wx + 40, wy + 20), (wx + 40, wy + wh - 20), 4)
        
        # Draw the green slider bar
        pygame.draw.rect(screen, (80, 250, 123), (wx + 10, int(self.bar_y), 60, 80)) # Active green bar
        
        # Draw the orange erratic fish circle icon
        pygame.draw.circle(screen, (255, 184, 108), (wx + 40, int(self.fish_y)), 10)
        
        # Catch progress gauge slider
        gauge_h = int(350 * (self.progress / 100.0))
        pygame.draw.rect(screen, (255, 85, 85), (wx + ww + 15, wy + wh - 50 - gauge_h, 15, gauge_h))
        pygame.draw.rect(screen, (255, 255, 255), (wx + ww + 15, wy + 50, 15, 350), 2)
`
  },
  {
    filename: "mining.py",
    description: "Generates vertical coordinate levels, destructible rocks coordinates, rare ores, and exit staircase indices.",
    code: `import pygame
import random

class MineBlock:
    def __init__(self, col, row, is_ladder=False):
        self.col = col
        self.row = row
        self.is_ladder = is_ladder
        # Block life metrics
        self.durability = 3
        self.block_type = random.choice(["Stone", "Coal_Vein", "Copper_Vein", "Gold_Vein"])

class MiningSystem:
    def __init__(self, grid_size):
        self.grid_size = grid_size
        self.current_mine_level = 1
        self.blocks = []
        self.generate_level()

    def generate_level(self):
        """Populates layout of ore deposits and locates random exit staircase."""
        self.blocks.clear()
        ladder_placed = False
        
        for r in range(4, 15):
            for c in range(4, 15):
                # Ensure spacing matrices exist
                if random.random() < 0.35:
                    self.blocks.append(MineBlock(c, r))
                    
        # Designate hidden stair exit ladder beneath any block
        if len(self.blocks) > 0:
            lucky_key = random.choice(self.blocks)
            lucky_key.is_ladder = True
            print(f"Stair ladder spawned behind boulder coordinate: {lucky_key.col}, {lucky_key.row}.")

    def pick_strike(self, target_col, target_row):
        """Attacks target rock with pickaxe. Drops raw ore resources when durability hits 0."""
        for idx in range(len(self.blocks)):
            block = self.blocks[idx]
            if block.col == target_col and block.row == target_row:
                block.durability -= 1
                if block.durability <= 0:
                    dropped_item_name = self.calculate_loot_drops(block.block_type)
                    has_ladder = block.is_ladder
                    self.blocks.pop(idx)
                    print(f"Rock cracked open. Yielded: {dropped_item_name}")
                    
                    if has_ladder:
                        print("You discovered a ladder leading further down into the mines!")
                        self.current_mine_level += 1
                        self.generate_level()
                        return "LADDER", "Stairs Down discovered!"
                    return "LOOT", dropped_item_name
                return "HIT", "Rock integrity decayed."
        return "MISS", "A swing and a miss!"

    def calculate_loot_drops(self, ore_type):
        if ore_type == "Stone": return "Stone"
        elif ore_type == "Coal_Vein": return "Coal"
        elif ore_type == "Copper_Vein": return "Copper Ore"
        elif ore_type == "Gold_Vein": return "Gold Ore"
        return "Stone"
`
  },
  {
    filename: "quest.py",
    description: "Integrates standard active task lists, tracking of quantities for objectives, and gold/friendship rewards.",
    code: `class Quest:
    def __init__(self, title, description, requester, target_item, target_count, reward_gold):
        self.title = title
        self.description = description
        self.requester = requester
        self.target_item = target_item
        self.target_count = target_count
        self.reward_gold = reward_gold
        self.current_count = 0
        self.completed = False

class QuestSystem:
    def __init__(self):
        # Default starting bulletin quests
        self.active_quests = [
            Quest(
                title="The Blacksmith's Geode",
                description="Clint needs 5 Copper Ores for a smelter prototype.",
                requester="Clint",
                target_item="Copper Ore",
                target_count=5,
                reward_gold=250
            ),
            Quest(
                title="Grandma's Fresh Turnips",
                description="Evelyn wants to bake a turnip pie. Harvest 3 Turnips.",
                requester="Evelyn",
                target_item="Turnip",
                target_count=3,
                reward_gold=120
            )
        ]

    def process_item_pickup(self, item_name, qty):
        """Scans active objectives and increments target quantity metrics."""
        for quest in self.active_quests:
            if not quest.completed and quest.target_item == item_name:
                quest.current_count += qty
                if quest.current_count >= quest.target_count:
                    quest.current_count = quest.target_count
                    print(f"Quest Objective '{quest.title}' update complete!")

    def attempt_delivery(self, npc_name, player_inventory, economy):
        """Completes active delivery quests when matching requester and items coincide."""
        for idx in range(len(self.active_quests)):
            quest = self.active_quests[idx]
            if not quest.completed and quest.requester == npc_name:
                # Assess inventory volume matching item target
                has_sufficient_items = False
                inventory_matching_sum = 0
                
                for slot in player_inventory.slots:
                    if slot and slot["name"] == quest.target_item:
                        inventory_matching_sum += slot["qty"]
                        
                if inventory_matching_sum >= quest.target_count:
                    # Deduct quest items
                    qty_rem = quest.target_count
                    for slot in player_inventory.slots:
                        if slot and slot["name"] == quest.target_item:
                            if slot["qty"] >= qty_rem:
                                slot["qty"] -= qty_rem
                                qty_rem = 0
                            else:
                                qty_rem -= slot["qty"]
                                slot = None
                        if qty_rem <= 0:
                            break
                            
                    # Process clean slots
                    for i in range(len(player_inventory.slots)):
                        if player_inventory.slots[i] and player_inventory.slots[i]["qty"] <= 0:
                            player_inventory.slots[i] = None
                            
                    # Delivery complete
                    quest.completed = True
                    economy.add_gold(quest.reward_gold)
                    print(f"Quest '{quest.title}' completed! Gained {quest.reward_gold} Gold.")
                    return True, f"Quest Completed! Received {quest.reward_gold} Gold!"
        return False, "No active deliverable quests found for this villager."
`
  },
  {
    filename: "economy.py",
    description: "Determines coordinates for shop arrays, active player balance increments, and shipping bin calculations.",
    code: `import pygame

class Economy:
    def __init__(self):
        self.gold = 500  # Starting gold balance
        
        # Selling tables catalog
        self.shop_inventory = {
            "Wheat Seed": {"cost": 10, "type": "SEED", "crop_name": "Wheat"},
            "Turnip Seed": {"cost": 20, "type": "SEED", "crop_name": "Turnip"},
            "Potato Seed": {"cost": 40, "type": "SEED", "crop_name": "Potato"},
            "Tomato Seed": {"cost": 50, "type": "SEED", "crop_name": "Tomato"},
            "Starfruit Seed": {"cost": 400, "type": "SEED", "crop_name": "Starfruit"}
        }

    def buy_item(self, seed_name, qty, player_inventory):
        if seed_name not in self.shop_inventory:
            return False, "This seed type is not stocked."
            
        cost_per_item = self.shop_inventory[seed_name]["cost"]
        total_cost = cost_per_item * qty
        
        if self.gold < total_cost:
            return False, f"Insufficient balance! Need {total_cost}G, but own only {self.gold}G."
            
        # Attempt cargo intake
        seed_meta = self.shop_inventory[seed_name]
        item_entry = {
            "name": seed_name,
            "type": seed_meta["type"],
            "crop_name": seed_meta["crop_name"],
            "qty": qty
        }
        
        cargo_placed = player_inventory.add_item(item_entry)
        if cargo_placed:
            self.gold -= total_cost
            print(f"Bought {qty}x {seed_name} for {total_cost}G.")
            return True, "Purchase success!"
        return False, "Inventory bags are full!"

    def sell_item_from_bag(self, inventory_slot_idx, player_inventory):
        """Converts crop or mineral item into gold with immediate balance payouts."""
        if inventory_slot_idx >= len(player_inventory.slots):
            return False, "Invalid slot reference index."
            
        slot = player_inventory.slots[inventory_slot_idx]
        if not slot:
            return False, "This storage slot is empty!"
            
        # Determine value index
        unit_price = 10
        if slot["type"] == "CROP":
            if slot["name"] == "Turnip": unit_price = 35
            elif slot["name"] == "Potato": unit_price = 80
            elif slot["name"] == "Tomato": unit_price = 150
            elif slot["name"] == "Starfruit": unit_price = 750
        elif slot["type"] == "MINERAL":
            unit_price = 50 # Standard raw mineral payout
            
        payout = unit_price * slot["qty"]
        self.gold += payout
        sold_item_name = slot["name"]
        volume = slot["qty"]
        
        # Dry out slot
        player_inventory.slots[inventory_slot_idx] = None
        print(f"Sold item: {sold_item_name} x{volume} for total: {payout}G.")
        return True, f"Sold for {payout} Gold!"

    def add_gold(self, amount):
        self.gold += amount
`
  },
  {
    filename: "weather.py",
    description: "Calculates variable coordinate weather loops (Rain, Sunny, Storms, Snow), and draws overlays over tilled soil matrix coordinates.",
    code: `import pygame
import random

class RainDrop:
    def __init__(self, x, y):
        self.pos = pygame.math.Vector2(x, y)
        self.speed = random.uniform(8, 14)
        self.len = random.uniform(10, 18)

    def fall(self, screen_h):
        # Direct vertical translation down using positive coordinates velocity
        self.pos.y += self.speed
        self.pos.x -= self.speed * 0.15 # Angled wind vector
        if self.pos.y > screen_h:
            self.pos.y = random.uniform(-50, -10)
            self.pos.x = random.uniform(0, 1280)

class WeatherSystem:
    def __init__(self):
        self.weather_states = ["sunny", "rain", "storm", "windy", "snow"]
        self.current_weather = "sunny"
        self.weather_particles = []
        self.clock_cycle_timer = 0
        self.set_weather("rain") # Starts with cool seasonal rain simulation

    def set_weather(self, weather_state):
        if weather_state in self.weather_states:
            self.current_weather = weather_state
            self.weather_particles.clear()
            
            # Setup specific graphics arrays
            if weather_state in ["rain", "storm"]:
                for i in range(150): # Render drop arrays
                    self.weather_particles.append(RainDrop(random.randint(0, 1280), random.randint(-100, 720)))
            elif weather_state == "snow":
                for i in range(100): # Render snow flakes coordinates arrays
                    snowflake = RainDrop(random.randint(0, 1280), random.randint(-100, 720))
                    snowflake.speed = random.uniform(2, 4) # Slow fall decay
                    self.weather_particles.append(snowflake)

    def update(self, dt):
        """Applies movement cycles to seasonal weather particles."""
        if self.current_weather in ["rain", "storm", "snow"]:
            for drop in self.weather_particles:
                drop.fall(720)

    def draw(self, screen):
        """Draws overlay lines and particles across physical coordinate grids."""
        if self.current_weather in ["rain", "storm"]:
            for drop in self.weather_particles:
                pygame.draw.line(screen, (100, 149, 237), (int(drop.pos.x), int(drop.pos.y)), 
                                 (int(drop.pos.x - 2), int(drop.pos.y + drop.len)), 2)
        elif self.current_weather == "snow":
            for drop in self.weather_particles:
                pygame.draw.circle(screen, (248, 248, 242), (int(drop.pos.x), int(drop.pos.y)), 2)
                
        # Optional dark filter overlays for stormy weather patterns
        if self.current_weather == "storm":
            overlay = pygame.Surface((screen.get_width(), screen.get_height()), pygame.SRCALPHA)
            overlay.fill((10, 10, 15, 60)) # Purplish gloomy storm shade overlay
            screen.blit(overlay, (0, 0))
`
  },
  {
    filename: "save_manager.py",
    description: "Interprets files structures in SQLite databases and JSON saves. Handles player inventory rows loading, tilled coordinates planting, and gold values validation on start.",
    code: `import sqlite3
import json
import os

class SaveManager:
    def __init__(self, game_ref):
        self.game = game_ref
        self.db_filepath = "save_data.db"
        self.json_filepath = "backup_save.json"
        self.init_sqlite_tables()

    def init_sqlite_tables(self):
        """Verifies table structural designs inside SQLite file database before loading."""
        conn = sqlite3.connect(self.db_filepath)
        cursor = conn.cursor()
        
        # 1. State/Globals Tracker
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS game_state (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                day INTEGER,
                season TEXT,
                gold INTEGER,
                hour INTEGER,
                minute INTEGER
            )
        """)
        
        # 2. Inventory Item slots
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS inventory_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slot_index INTEGER,
                name TEXT,
                item_type TEXT,
                qty INTEGER
            )
        """)
        
        # 3. Terrain Grid cells
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS terrain_coordinates (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                col INTEGER,
                row INTEGER,
                tilled INTEGER,
                watered INTEGER,
                crop_name TEXT,
                crop_age INTEGER
            )
        """)
        
        conn.commit()
        conn.close()

    def export_sqlite(self):
        """Dumps runtime variable matrices back inside SQLite tables on safe exit."""
        conn = sqlite3.connect(self.db_filepath)
        cursor = conn.cursor()
        
        # Wipe old values prior to sequential seeding
        cursor.execute("DELETE FROM game_state")
        cursor.execute("DELETE FROM inventory_items")
        cursor.execute("DELETE FROM terrain_coordinates")
        
        # Save game state variables
        season_now = self.game.seasons[self.game.season_index]
        cursor.execute("INSERT INTO game_state (day, season, gold, hour, minute) VALUES (?, ?, ?, ?, ?)",
                       (self.game.day, season_now, self.game.economy.gold, self.game.hour, self.game.minute))
                       
        # Save items slots
        for idx in range(len(self.game.inventory.slots)):
            item = self.game.inventory.slots[idx]
            if item:
                cursor.execute("INSERT INTO inventory_items (slot_index, name, item_type, qty) VALUES (?, ?, ?, ?)",
                               (idx, item["name"], item["type"], item["qty"]))
                               
        # Save active farm coordinates
        for (col, row), tile in self.game.farm.terrain.items():
            crop_name = tile["crop"]["name"] if tile["crop"] else None
            crop_age = tile["crop"]["age"] if tile["crop"] else None
            cursor.execute("INSERT INTO terrain_coordinates (col, row, tilled, watered, crop_name, crop_age) VALUES (?, ?, ?, ?, ?, ?)",
                           (col, row, int(tile["tilled"]), int(tile["watered"]), crop_name, crop_age))
                           
        conn.commit()
        conn.close()
        print("Progress database save sequence committed successfully!")

    def export_json_backup(self):
        """Alternate JSON backup file serialization routine."""
        data_packet = {
            "gold": self.game.economy.gold,
            "day": self.game.day,
            "season": self.game.seasons[self.game.season_index],
            "inventory": [item for item in self.game.inventory.slots if item is not None]
        }
        with open(self.json_filepath, "w") as f:
            json.dump(data_packet, f, indent=4)
        print("JSON flat file progress saved backup successfully!")
`
  },
  {
    filename: "gemini_service.py",
    description: "Declares Python SDK wrappers for interacting with Google Gemini API models, using system roles to generate schedules, quests, and conversations.",
    code: `# Uses the official, modern google-genai Python SDK package 
from google import genai
from google.genai import types
import json

class GeminiAIService:
    def __init__(self, api_key):
        """Initializes client context wrapping Google GenAI SDK rules."""
        # Using the direct modern instantiation method
        self.client = genai.Client(api_key=api_key)
        self.model_alias = "gemini-3.5-flash"

    def fetch_dialogue_with_memory(self, NPC_profile, user_speech_history):
        """Interfaces with Gemini 3.5 Flash chat models to yield conversational tokens."""
        prompt = f"""
        Roleplay as {NPC_profile['name']}, with personality: {NPC_profile['personality']}.
        Occupation profile: {NPC_profile['role']}.
        Likes: {NPC_profile['likes']}. Dislikes: {NPC_profile['dislikes']}.
        
        The farming simulator player approaches you and says: 
        "{user_speech_history[-1]}"
        
        Respond with charming dialogue suited for a cozy retro RPG textbox (max 2-3 sentences).
        """
        
        response = self.client.models.generate_content(
            model=self.model_alias,
            contents=prompt,
            config=types.GenerateContentConfig(
                system_instruction="Keep dialogue immersive and focused strictly on cozy RPG roleplay.",
                temperature=0.75
            )
        )
        return response.text

    def generate_random_festival(self, season):
        """Creates a vibrant town event outline with structured schedules."""
        prompt = f"Design a highly unique seasonal festival for Pelican Town during {season}. Return title, event description, mini-game challenge, and special shops inventory in strict JSON structure."
        
        response = self.client.models.generate_content(
            model=self.model_alias,
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                # Setting type schemas to match output structure
                response_schema=types.Schema(
                    type=types.Type.OBJECT,
                    properties={
                        "festival_title": types.Schema(type=types.Type.STRING),
                        "background_theme": types.Schema(type=types.Type.STRING),
                        "npc_reaction": types.Schema(type=types.Type.STRING),
                    },
                    required=["festival_title", "background_theme", "npc_reaction"]
                ),
                temperature=0.8
            )
        )
        return json.loads(response.text)
`
  }
];
