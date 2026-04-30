
define(['../../shared/js/gametypes'], function() {
    
    var ShopData = {
        
        weapons: [
            {
                id: "sword1",
                name: "Iron Sword",
                kind: Types.Entities.SWORD1,
                type: "weapon",
                price: 0,
                attack: 5,
                description: "Basic iron sword. Your starting weapon.",
                sprite: "item-sword1"
            },
            {
                id: "sword2",
                name: "Steel Sword",
                kind: Types.Entities.SWORD2,
                type: "weapon",
                price: 100,
                attack: 10,
                description: "A stronger steel sword. +5 attack damage.",
                sprite: "item-sword2"
            },
            {
                id: "axe",
                name: "Battle Axe",
                kind: Types.Entities.AXE,
                type: "weapon",
                price: 200,
                attack: 15,
                description: "A heavy battle axe. +10 attack damage.",
                sprite: "item-axe"
            },
            {
                id: "morningstar",
                name: "Morning Star",
                kind: Types.Entities.MORNINGSTAR,
                type: "weapon",
                price: 350,
                attack: 20,
                description: "A spiked morning star. +15 attack damage.",
                sprite: "item-morningstar"
            },
            {
                id: "bluesword",
                name: "Magic Sword",
                kind: Types.Entities.BLUESWORD,
                type: "weapon",
                price: 500,
                attack: 25,
                description: "Enchanted with magic. +20 attack damage.",
                sprite: "item-bluesword"
            },
            {
                id: "redsword",
                name: "Blazing Sword",
                kind: Types.Entities.REDSWORD,
                type: "weapon",
                price: 800,
                attack: 30,
                description: "A sword imbued with fire. +25 attack damage.",
                sprite: "item-redsword"
            },
            {
                id: "goldensword",
                name: "Golden Sword",
                kind: Types.Entities.GOLDENSWORD,
                type: "weapon",
                price: 1500,
                attack: 35,
                description: "The legendary golden sword. +30 attack damage.",
                sprite: "item-goldensword"
            }
        ],
        
        armors: [
            {
                id: "clotharmor",
                name: "Cloth Armor",
                kind: Types.Entities.CLOTHARMOR,
                type: "armor",
                price: 0,
                defense: 1,
                maxHp: 80,
                description: "Basic cloth armor. Your starting armor.",
                sprite: "item-clotharmor"
            },
            {
                id: "leatherarmor",
                name: "Leather Armor",
                kind: Types.Entities.LEATHERARMOR,
                type: "armor",
                price: 150,
                defense: 2,
                maxHp: 110,
                description: "Light leather armor. +1 defense, +30 HP.",
                sprite: "item-leatherarmor"
            },
            {
                id: "mailarmor",
                name: "Mail Armor",
                kind: Types.Entities.MAILARMOR,
                type: "armor",
                price: 300,
                defense: 3,
                maxHp: 140,
                description: "Chain mail armor. +2 defense, +60 HP.",
                sprite: "item-mailarmor"
            },
            {
                id: "platearmor",
                name: "Plate Armor",
                kind: Types.Entities.PLATEARMOR,
                type: "armor",
                price: 500,
                defense: 4,
                maxHp: 170,
                description: "Heavy plate armor. +3 defense, +90 HP.",
                sprite: "item-platearmor"
            },
            {
                id: "redarmor",
                name: "Ruby Armor",
                kind: Types.Entities.REDARMOR,
                type: "armor",
                price: 900,
                defense: 5,
                maxHp: 200,
                description: "Enchanted ruby armor. +4 defense, +120 HP.",
                sprite: "item-redarmor"
            },
            {
                id: "goldenarmor",
                name: "Golden Armor",
                kind: Types.Entities.GOLDENARMOR,
                type: "armor",
                price: 2000,
                defense: 6,
                maxHp: 230,
                description: "The legendary golden armor. +5 defense, +150 HP.",
                sprite: "item-goldenarmor"
            }
        ],
        
        shoes: [
            {
                id: "basicshoes",
                name: "Basic Shoes",
                kind: Types.Entities.BASICSHOES,
                type: "shoes",
                price: 0,
                speed: 0,
                defense: 0,
                description: "Basic cloth shoes. No additional bonuses.",
                sprite: "item-shoes1"
            },
            {
                id: "leathershoes",
                name: "Leather Boots",
                kind: Types.Entities.LEATHERSHOES,
                type: "shoes",
                price: 100,
                speed: 5,
                defense: 0,
                description: "Light leather boots. +5% movement speed.",
                sprite: "item-shoes2"
            },
            {
                id: "ironshoes",
                name: "Iron Boots",
                kind: Types.Entities.IRONSHOES,
                type: "shoes",
                price: 250,
                speed: 3,
                defense: 1,
                description: "Heavy iron boots. +3% speed, +1 defense.",
                sprite: "item-shoes3"
            },
            {
                id: "goldenshoes",
                name: "Golden Boots",
                kind: Types.Entities.GOLDENSHOES,
                type: "shoes",
                price: 600,
                speed: 10,
                defense: 2,
                description: "Ornate golden boots. +10% speed, +2 defense.",
                sprite: "item-shoes4"
            },
            {
                id: "dragonshoes",
                name: "Dragon Scale Boots",
                kind: Types.Entities.DRAGONSHOES,
                type: "shoes",
                price: 1200,
                speed: 15,
                defense: 3,
                description: "Boots made from dragon scales. +15% speed, +3 defense.",
                sprite: "item-shoes5"
            }
        ],
        
        skins: [
            {
                id: "defaultskin",
                name: "Default Appearance",
                kind: Types.Entities.DEFAULTSKIN,
                type: "skin",
                price: 0,
                attackBonus: 0,
                defenseBonus: 0,
                hpBonus: 0,
                description: "Your default warrior appearance.",
                sprite: "clotharmor"
            },
            {
                id: "ninjaskin",
                name: "Ninja Outfit",
                kind: Types.Entities.NINJASKIN,
                type: "skin",
                price: 500,
                attackBonus: 2,
                defenseBonus: 0,
                hpBonus: 0,
                description: "A stealthy ninja outfit. +2 attack damage.",
                sprite: "ninja"
            },
            {
                id: "wizardskin",
                name: "Wizard Robes",
                kind: Types.Entities.WIZARDSKIN,
                type: "skin",
                price: 500,
                attackBonus: 0,
                defenseBonus: 0,
                hpBonus: 20,
                description: "Mystical wizard robes. +20 HP.",
                sprite: "wizard"
            },
            {
                id: "knightskin",
                name: "Knight Armor",
                kind: Types.Entities.KNIGHTSKIN,
                type: "skin",
                price: 800,
                attackBonus: 1,
                defenseBonus: 2,
                hpBonus: 10,
                description: "Noble knight armor. +1 attack, +2 defense, +10 HP.",
                sprite: "knight"
            },
            {
                id: "dragonskin",
                name: "Dragon Slayer",
                kind: Types.Entities.DRAGONSKIN,
                type: "skin",
                price: 1500,
                attackBonus: 5,
                defenseBonus: 3,
                hpBonus: 30,
                description: "Legendary dragon slayer armor. +5 attack, +3 defense, +30 HP.",
                sprite: "dragonslayer"
            }
        ]
    };
    
    ShopData.getAllItems = function() {
        return _.union(
            ShopData.weapons,
            ShopData.armors,
            ShopData.shoes,
            ShopData.skins
        );
    };
    
    ShopData.getItemById = function(id) {
        var items = ShopData.getAllItems();
        return _.find(items, function(item) {
            return item.id === id;
        });
    };
    
    ShopData.getItemByKind = function(kind) {
        var items = ShopData.getAllItems();
        return _.find(items, function(item) {
            return item.kind === kind;
        });
    };
    
    ShopData.getDefaultEquipment = function() {
        return {
            weapon: "sword1",
            armor: "clotharmor",
            shoes: "basicshoes",
            skin: "defaultskin"
        };
    };
    
    return ShopData;
});
