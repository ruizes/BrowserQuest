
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

Formulas.classDmg = function(weaponLevel, armorLevel, className, playerLevel, targetArmorLevel) {
    var classProps = Types.getClassProperties(className);
    if(!classProps) {
        return Formulas.dmg(weaponLevel, armorLevel);
    }
    
    var baseAttack = classProps.baseAttack + (playerLevel - 1) * classProps.attackPerLevel;
    var magicPower = classProps.baseMagicPower + (playerLevel - 1) * classProps.magicPowerPerLevel;
    
    var weaponDamage = weaponLevel * Utils.randomInt(5, 10);
    var totalDamage = weaponDamage + baseAttack;
    
    if(className === "mage") {
        totalDamage += Math.floor(magicPower * 0.8);
    }
    
    var absorbed = (targetArmorLevel || armorLevel) * Utils.randomInt(1, 3);
    var dmg = totalDamage - absorbed;
    
    if(dmg <= 0) {
        return Utils.randomInt(0, 3);
    } else {
        return dmg;
    }
};

Formulas.skillDamage = function(weaponLevel, armorLevel, className, playerLevel, skillIndex) {
    var classProps = Types.getClassProperties(className);
    if(!classProps || !classProps.skills || !classProps.skills[skillIndex]) {
        return Formulas.classDmg(weaponLevel, armorLevel, className, playerLevel);
    }
    
    var skill = classProps.skills[skillIndex];
    var baseDamage = Formulas.classDmg(weaponLevel, armorLevel, className, playerLevel);
    var finalDamage = Math.floor(baseDamage * skill.damageMultiplier);
    
    if(skill.magicPowerBonus) {
        var magicPower = classProps.baseMagicPower + (playerLevel - 1) * classProps.magicPowerPerLevel;
        finalDamage += Math.floor(magicPower * skill.magicPowerBonus);
    }
    
    return finalDamage;
};

Formulas.hp = function(armorLevel) {
    var hp = 80 + ((armorLevel - 1) * 30);
    return hp;
};

Formulas.classHp = function(className, playerLevel, armorLevel) {
    var classProps = Types.getClassProperties(className);
    if(!classProps) {
        return Formulas.hp(armorLevel);
    }
    
    var baseHp = classProps.baseHp;
    var hpPerLevel = classProps.hpPerLevel;
    var armorBonus = (armorLevel - 1) * 15;
    
    var totalHp = baseHp + (playerLevel - 1) * hpPerLevel + armorBonus;
    return Math.floor(totalHp);
};

Formulas.classArmor = function(className, playerLevel, armorLevel) {
    var classProps = Types.getClassProperties(className);
    if(!classProps) {
        return armorLevel;
    }
    
    var baseArmor = classProps.baseArmor;
    var armorPerLevel = classProps.armorPerLevel;
    var equipmentArmor = armorLevel;
    
    var totalArmor = baseArmor + (playerLevel - 1) * armorPerLevel + equipmentArmor;
    return Math.floor(totalArmor);
};

Formulas.xpForLevel = function(level) {
    return Math.floor(100 * Math.pow(1.5, level - 1));
};

Formulas.xpFromKill = function(mobLevel, playerLevel) {
    var baseXp = 50 * mobLevel;
    var levelDiff = playerLevel - mobLevel;
    
    if(levelDiff > 5) {
        baseXp *= 0.2;
    } else if(levelDiff > 3) {
        baseXp *= 0.5;
    } else if(levelDiff < -3) {
        baseXp *= 1.5;
    }
    
    return Math.floor(baseXp);
};

if(!(typeof exports === 'undefined')) {
    module.exports = Formulas;
}