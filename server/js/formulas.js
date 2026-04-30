
var Utils = require("./utils"),
    Types = require("../../shared/js/gametypes");

var Formulas = {};

Formulas.dmg = function(weaponLevel, armorLevel) {
    var dealt = weaponLevel * Utils.randomInt(5, 10),
        absorbed = armorLevel * Utils.randomInt(1, 3),
        dmg =  dealt - absorbed;
    
    if(dmg <= 0) {
        return Utils.randomInt(0, 3);
    } else {
        return dmg;
    }
};

Formulas.hp = function(armorLevel) {
    var hp = 80 + ((armorLevel - 1) * 30);
    return hp;
};

Formulas.expForLevel = function(level) {
    var baseExp = 100;
    var multiplier = 1.5;
    return Math.floor(baseExp * Math.pow(multiplier, level - 1));
};

Formulas.expFromMob = function(mobLevel, playerLevel) {
    var baseExp = 20 + (mobLevel * 10);
    var levelDiff = mobLevel - playerLevel;
    if(levelDiff > 3) {
        baseExp = Math.floor(baseExp * 1.5);
    } else if(levelDiff < -3) {
        baseExp = Math.floor(baseExp * 0.5);
    }
    return Math.max(1, baseExp);
};

Formulas.hpForLevel = function(level, armorLevel) {
    var baseHp = Formulas.hp(armorLevel);
    var levelBonus = (level - 1) * 20;
    return baseHp + levelBonus;
};

Formulas.attackBonus = function(level) {
    return Math.floor((level - 1) * 0.5);
};

Formulas.defenseBonus = function(level) {
    return Math.floor((level - 1) * 0.3);
};

Formulas.skillDamage = function(skillKind, playerLevel, mobArmorLevel) {
    var baseDamage = Types.getSkillDamage(skillKind, playerLevel);
    var absorbed = mobArmorLevel * Utils.randomInt(1, 2);
    var dmg = baseDamage - absorbed;
    
    if(dmg <= 0) {
        return Utils.randomInt(1, 3);
    } else {
        return dmg;
    }
};

Formulas.maxMana = function(level) {
    return 50 + (level * 10);
};

Formulas.manaRegen = function(level) {
    return 1 + Math.floor(level / 3);
};

if(!(typeof exports === 'undefined')) {
    module.exports = Formulas;
}