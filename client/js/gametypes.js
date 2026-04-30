
Types = {
    Messages: {
        HELLO: 0,
        WELCOME: 1,
        SPAWN: 2,
        DESPAWN: 3,
        MOVE: 4,
        LOOTMOVE: 5,
        AGGRO: 6,
        ATTACK: 7,
        HIT: 8,
        HURT: 9,
        HEALTH: 10,
        CHAT: 11,
        LOOT: 12,
        EQUIP: 13,
        DROP: 14,
        TELEPORT: 15,
        DAMAGE: 16,
        POPULATION: 17,
        KILL: 18,
        LIST: 19,
        WHO: 20,
        ZONE: 21,
        DESTROY: 22,
        HP: 23,
        BLINK: 24,
        OPEN: 25,
        CHECK: 26,
        SHOP_LIST: 27,
        SHOP_BUY: 28,
        SHOP_SELL: 29,
        SHOP_CONFIRM: 30,
        GOLD_UPDATE: 31,
        INVENTORY_LIST: 32,
        EQUIP_ITEM: 33,
        EXP_UPDATE: 34,
        LEVEL_UP: 35,
        SKILL_LEARN: 36,
        SKILL_USE: 37,
        SKILL_COOLDOWN: 38
    },
    
    Entities: {
        WARRIOR: 1,
        
        // Mobs
        RAT: 2,
        SKELETON: 3,
        GOBLIN: 4,
        OGRE: 5,
        SPECTRE: 6,
        CRAB: 7,
        BAT: 8,
        WIZARD: 9,
        EYE: 10,
        SNAKE: 11,
        SKELETON2: 12,
        BOSS: 13,
        DEATHKNIGHT: 14,
        
        // Armors
        FIREFOX: 20,
        CLOTHARMOR: 21,
        LEATHERARMOR: 22,
        MAILARMOR: 23,
        PLATEARMOR: 24,
        REDARMOR: 25,
        GOLDENARMOR: 26,
        
        // Shoes
        BASICSHOES: 70,
        LEATHERSHOES: 71,
        IRONSHOES: 72,
        GOLDENSHOES: 73,
        DRAGONSHOES: 74,
        
        // Skins
        DEFAULTSKIN: 75,
        NINJASKIN: 76,
        WIZARDSKIN: 77,
        KNIGHTSKIN: 78,
        DRAGONSKIN: 79,
        
        // Objects
        FLASK: 35,
        BURGER: 36,
        CHEST: 37,
        FIREPOTION: 38,
        CAKE: 39,
        
        // NPCs
        GUARD: 40,
        KING: 41,
        OCTOCAT: 42,
        VILLAGEGIRL: 43,
        VILLAGER: 44,
        PRIEST: 45,
        SCIENTIST: 46,
        AGENT: 47,
        RICK: 48,
        NYAN: 49,
        SORCERER: 50,
        BEACHNPC: 51,
        FORESTNPC: 52,
        DESERTNPC: 53,
        LAVANPC: 54,
        CODER: 55,
        
        // Weapons
        SWORD1: 60,
        SWORD2: 61,
        REDSWORD: 62,
        GOLDENSWORD: 63,
        MORNINGSTAR: 64,
        AXE: 65,
        BLUESWORD: 66
    },
    
    Skills: {
        FIREBALL: 100,
        ICEBOLT: 101
    },
    
    Orientations: {
        UP: 1,
        DOWN: 2,
        LEFT: 3,
        RIGHT: 4
    }
};

var kinds = {
    warrior: [Types.Entities.WARRIOR, "player"],
    
    rat: [Types.Entities.RAT, "mob"],
    skeleton: [Types.Entities.SKELETON , "mob"],
    goblin: [Types.Entities.GOBLIN, "mob"],
    ogre: [Types.Entities.OGRE, "mob"],
    spectre: [Types.Entities.SPECTRE, "mob"],
    deathknight: [Types.Entities.DEATHKNIGHT, "mob"],
    crab: [Types.Entities.CRAB, "mob"],
    snake: [Types.Entities.SNAKE, "mob"],
    bat: [Types.Entities.BAT, "mob"],
    wizard: [Types.Entities.WIZARD, "mob"],
    eye: [Types.Entities.EYE, "mob"],
    skeleton2: [Types.Entities.SKELETON2, "mob"],
    boss: [Types.Entities.BOSS, "mob"],

    sword1: [Types.Entities.SWORD1, "weapon"],
    sword2: [Types.Entities.SWORD2, "weapon"],
    axe: [Types.Entities.AXE, "weapon"],
    redsword: [Types.Entities.REDSWORD, "weapon"],
    bluesword: [Types.Entities.BLUESWORD, "weapon"],
    goldensword: [Types.Entities.GOLDENSWORD, "weapon"],
    morningstar: [Types.Entities.MORNINGSTAR, "weapon"],
    
    firefox: [Types.Entities.FIREFOX, "armor"],
    clotharmor: [Types.Entities.CLOTHARMOR, "armor"],
    leatherarmor: [Types.Entities.LEATHERARMOR, "armor"],
    mailarmor: [Types.Entities.MAILARMOR, "armor"],
    platearmor: [Types.Entities.PLATEARMOR, "armor"],
    redarmor: [Types.Entities.REDARMOR, "armor"],
    goldenarmor: [Types.Entities.GOLDENARMOR, "armor"],
    
    basicshoes: [Types.Entities.BASICSHOES, "shoes"],
    leathershoes: [Types.Entities.LEATHERSHOES, "shoes"],
    ironshoes: [Types.Entities.IRONSHOES, "shoes"],
    goldenshoes: [Types.Entities.GOLDENSHOES, "shoes"],
    dragonshoes: [Types.Entities.DRAGONSHOES, "shoes"],
    
    defaultskin: [Types.Entities.DEFAULTSKIN, "skin"],
    ninjaskin: [Types.Entities.NINJASKIN, "skin"],
    wizardskin: [Types.Entities.WIZARDSKIN, "skin"],
    knightskin: [Types.Entities.KNIGHTSKIN, "skin"],
    dragonskin: [Types.Entities.DRAGONSKIN, "skin"],

    flask: [Types.Entities.FLASK, "object"],
    cake: [Types.Entities.CAKE, "object"],
    burger: [Types.Entities.BURGER, "object"],
    chest: [Types.Entities.CHEST, "object"],
    firepotion: [Types.Entities.FIREPOTION, "object"],

    guard: [Types.Entities.GUARD, "npc"],
    villagegirl: [Types.Entities.VILLAGEGIRL, "npc"],
    villager: [Types.Entities.VILLAGER, "npc"],
    coder: [Types.Entities.CODER, "npc"],
    scientist: [Types.Entities.SCIENTIST, "npc"],
    priest: [Types.Entities.PRIEST, "npc"],
    king: [Types.Entities.KING, "npc"],
    rick: [Types.Entities.RICK, "npc"],
    nyan: [Types.Entities.NYAN, "npc"],
    sorcerer: [Types.Entities.SORCERER, "npc"],
    agent: [Types.Entities.AGENT, "npc"],
    octocat: [Types.Entities.OCTOCAT, "npc"],
    beachnpc: [Types.Entities.BEACHNPC, "npc"],
    forestnpc: [Types.Entities.FORESTNPC, "npc"],
    desertnpc: [Types.Entities.DESERTNPC, "npc"],
    lavanpc: [Types.Entities.LAVANPC, "npc"],
    
    getType: function(kind) {
        return kinds[Types.getKindAsString(kind)][1];
    }
};

Types.rankedWeapons = [
    Types.Entities.SWORD1,
    Types.Entities.SWORD2,
    Types.Entities.AXE,
    Types.Entities.MORNINGSTAR,
    Types.Entities.BLUESWORD,
    Types.Entities.REDSWORD,
    Types.Entities.GOLDENSWORD
];

Types.rankedArmors = [
    Types.Entities.CLOTHARMOR,
    Types.Entities.LEATHERARMOR,
    Types.Entities.MAILARMOR,
    Types.Entities.PLATEARMOR,
    Types.Entities.REDARMOR,
    Types.Entities.GOLDENARMOR
];

Types.rankedShoes = [
    Types.Entities.BASICSHOES,
    Types.Entities.LEATHERSHOES,
    Types.Entities.IRONSHOES,
    Types.Entities.GOLDENSHOES,
    Types.Entities.DRAGONSHOES
];

Types.rankedSkins = [
    Types.Entities.DEFAULTSKIN,
    Types.Entities.NINJASKIN,
    Types.Entities.WIZARDSKIN,
    Types.Entities.KNIGHTSKIN,
    Types.Entities.DRAGONSKIN
];

Types.getWeaponRank = function(weaponKind) {
    return _.indexOf(Types.rankedWeapons, weaponKind);
};

Types.getArmorRank = function(armorKind) {
    return _.indexOf(Types.rankedArmors, armorKind);
};

Types.getShoesRank = function(shoesKind) {
    return _.indexOf(Types.rankedShoes, shoesKind);
};

Types.getSkinRank = function(skinKind) {
    return _.indexOf(Types.rankedSkins, skinKind);
};

Types.isPlayer = function(kind) {
    return kinds.getType(kind) === "player";
};

Types.isMob = function(kind) {
    return kinds.getType(kind) === "mob";
};

Types.isNpc = function(kind) {
    return kinds.getType(kind) === "npc";
};

Types.isCharacter = function(kind) {
    return Types.isMob(kind) || Types.isNpc(kind) || Types.isPlayer(kind);
};

Types.isArmor = function(kind) {
    return kinds.getType(kind) === "armor";
};

Types.isWeapon = function(kind) {
    return kinds.getType(kind) === "weapon";
};

Types.isObject = function(kind) {
    return kinds.getType(kind) === "object";
};

Types.isShoes = function(kind) {
    return kinds.getType(kind) === "shoes";
};

Types.isSkin = function(kind) {
    return kinds.getType(kind) === "skin";
};

Types.isChest = function(kind) {
    return kind === Types.Entities.CHEST;
};

Types.isItem = function(kind) {
    return Types.isWeapon(kind) 
        || Types.isArmor(kind) 
        || Types.isShoes(kind)
        || Types.isSkin(kind)
        || (Types.isObject(kind) && !Types.isChest(kind));
};

Types.isHealingItem = function(kind) {
    return kind === Types.Entities.FLASK 
        || kind === Types.Entities.BURGER;
};

Types.isExpendableItem = function(kind) {
    return Types.isHealingItem(kind)
        || kind === Types.Entities.FIREPOTION
        || kind === Types.Entities.CAKE;
};

Types.getKindFromString = function(kind) {
    if(kind in kinds) {
        return kinds[kind][0];
    }
};

Types.getKindAsString = function(kind) {
    for(var k in kinds) {
        if(kinds[k][0] === kind) {
            return k;
        }
    }
};

Types.forEachKind = function(callback) {
    for(var k in kinds) {
        callback(kinds[k][0], k);
    }
};

Types.forEachArmor = function(callback) {
    Types.forEachKind(function(kind, kindName) {
        if(Types.isArmor(kind)) {
            callback(kind, kindName);
        }
    });
};

Types.forEachMobOrNpcKind = function(callback) {
    Types.forEachKind(function(kind, kindName) {
        if(Types.isMob(kind) || Types.isNpc(kind)) {
            callback(kind, kindName);
        }
    });
};

Types.forEachArmorKind = function(callback) {
    Types.forEachKind(function(kind, kindName) {
        if(Types.isArmor(kind)) {
            callback(kind, kindName);
        }
    });
};

Types.getOrientationAsString = function(orientation) {
    switch(orientation) {
        case Types.Orientations.LEFT: return "left"; break;
        case Types.Orientations.RIGHT: return "right"; break;
        case Types.Orientations.UP: return "up"; break;
        case Types.Orientations.DOWN: return "down"; break;
    }
};

Types.getRandomItemKind = function(item) {
    var all = _.union(this.rankedWeapons, this.rankedArmors),
        forbidden = [Types.Entities.SWORD1, Types.Entities.CLOTHARMOR],
        itemKinds = _.difference(all, forbidden),
        i = Math.floor(Math.random() * _.size(itemKinds));
    
    return itemKinds[i];
};

Types.getMessageTypeAsString = function(type) {
    var typeName;
    _.each(Types.Messages, function(value, name) {
        if(value === type) {
            typeName = name;
        }
    });
    if(!typeName) {
        typeName = "UNKNOWN";
    }
    return typeName;
};

var skills = {
    fireball: [Types.Skills.FIREBALL, "skill"],
    icebolt: [Types.Skills.ICEBOLT, "skill"]
};

Types.rankedSkills = [
    Types.Skills.FIREBALL,
    Types.Skills.ICEBOLT
];

Types.getSkillRank = function(skillKind) {
    return _.indexOf(Types.rankedSkills, skillKind);
};

Types.isSkill = function(kind) {
    return _.indexOf(Types.rankedSkills, kind) >= 0;
};

Types.getSkillName = function(kind) {
    switch(kind) {
        case Types.Skills.FIREBALL: return "fireball";
        case Types.Skills.ICEBOLT: return "icebolt";
        default: return null;
    }
};

Types.getSkillKindFromString = function(skillName) {
    switch(skillName) {
        case "fireball": return Types.Skills.FIREBALL;
        case "icebolt": return Types.Skills.ICEBOLT;
        default: return null;
    }
};

Types.getSkillDisplayName = function(kind) {
    switch(kind) {
        case Types.Skills.FIREBALL: return "火球术";
        case Types.Skills.ICEBOLT: return "寒冰弹";
        default: return "未知技能";
    }
};

Types.getSkillRequiredLevel = function(skillKind) {
    switch(skillKind) {
        case Types.Skills.FIREBALL: return 2;
        case Types.Skills.ICEBOLT: return 3;
        default: return 1;
    }
};

Types.getSkillDamage = function(skillKind, playerLevel) {
    var baseDamage = 0;
    switch(skillKind) {
        case Types.Skills.FIREBALL: baseDamage = 15; break;
        case Types.Skills.ICEBOLT: baseDamage = 12; break;
    }
    return baseDamage + (playerLevel * 2);
};

Types.getSkillCooldown = function(skillKind) {
    switch(skillKind) {
        case Types.Skills.FIREBALL: return 3000;
        case Types.Skills.ICEBOLT: return 2000;
        default: return 1000;
    }
};

Types.getSkillManaCost = function(skillKind) {
    switch(skillKind) {
        case Types.Skills.FIREBALL: return 10;
        case Types.Skills.ICEBOLT: return 8;
        default: return 5;
    }
};

if(!(typeof exports === 'undefined')) {
    module.exports = Types;
}