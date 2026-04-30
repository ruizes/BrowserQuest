
var cls = require("./lib/class"),
    Messages = require("./message"),
    Utils = require("./utils"),
    Properties = require("./properties"),
    Formulas = require("./formulas"),
    Types = require("../../shared/js/gametypes");

module.exports = Character = Entity.extend({
    init: function(id, type, kind, x, y) {
        this._super(id, type, kind, x, y);
        
        this.orientation = Utils.randomOrientation();
        this.attackers = {};
        this.target = null;
        
        this.level = 1;
        this.experience = 0;
        this.maxLevel = 10;
        
        this.mana = 50;
        this.maxMana = 50;
        
        this.skills = [];
        this.skillCooldowns = {};
    },
    
    getState: function() {
        var basestate = this._getBaseState(),
            state = [];
        
        state.push(this.orientation);
        if(this.target) {
            state.push(this.target);
        }
        
        return basestate.concat(state);
    },
    
    resetHitPoints: function(maxHitPoints) {
        this.maxHitPoints = maxHitPoints;
        this.hitPoints = this.maxHitPoints;
    },
    
    regenHealthBy: function(value) {
        var hp = this.hitPoints,
            max = this.maxHitPoints;
            
        if(hp < max) {
            if(hp + value <= max) {
                this.hitPoints += value;
            }
            else {
                this.hitPoints = max;
            }
        }
    },
    
    hasFullHealth: function() {
        return this.hitPoints === this.maxHitPoints;
    },
    
    setTarget: function(entity) {
        this.target = entity.id;
    },
    
    clearTarget: function() {
        this.target = null;
    },
    
    hasTarget: function() {
        return this.target !== null;
    },
    
    attack: function() {
        return new Messages.Attack(this.id, this.target);
    },
    
    health: function() {
        return new Messages.Health(this.hitPoints, false);
    },
    
    regen: function() {
        return new Messages.Health(this.hitPoints, true);
    },
    
    addAttacker: function(entity) {
        if(entity) {
            this.attackers[entity.id] = entity;
        }
    },
    
    removeAttacker: function(entity) {
        if(entity && entity.id in this.attackers) {
            delete this.attackers[entity.id];
            log.debug(this.id +" REMOVED ATTACKER "+ entity.id);
        }
    },
    
    forEachAttacker: function(callback) {
        for(var id in this.attackers) {
            callback(this.attackers[id]);
        }
    },
    
    setLevel: function(level) {
        this.level = Math.min(level, this.maxLevel);
        this.updateMana();
    },
    
    getLevel: function() {
        return this.level;
    },
    
    addExperience: function(amount) {
        if(this.level >= this.maxLevel) {
            return false;
        }
        
        this.experience += amount;
        var expNeeded = Formulas.expForLevel(this.level);
        var leveledUp = false;
        
        while(this.experience >= expNeeded && this.level < this.maxLevel) {
            this.experience -= expNeeded;
            this.level += 1;
            leveledUp = true;
            expNeeded = Formulas.expForLevel(this.level);
        }
        
        if(leveledUp) {
            this.updateMana();
        }
        
        return leveledUp;
    },
    
    getExperience: function() {
        return this.experience;
    },
    
    getExpForNextLevel: function() {
        return Formulas.expForLevel(this.level);
    },
    
    setMana: function(mana) {
        this.mana = Math.max(0, Math.min(mana, this.maxMana));
    },
    
    updateMana: function() {
        this.maxMana = Formulas.maxMana(this.level);
        this.mana = this.maxMana;
    },
    
    getMana: function() {
        return this.mana;
    },
    
    getMaxMana: function() {
        return this.maxMana;
    },
    
    regenMana: function() {
        var regenAmount = Formulas.manaRegen(this.level);
        this.mana = Math.min(this.mana + regenAmount, this.maxMana);
    },
    
    hasSkill: function(skillKind) {
        return this.skills.indexOf(skillKind) >= 0;
    },
    
    learnSkill: function(skillKind) {
        if(!this.hasSkill(skillKind)) {
            var requiredLevel = Types.getSkillRequiredLevel(skillKind);
            if(this.level >= requiredLevel) {
                this.skills.push(skillKind);
                return true;
            }
        }
        return false;
    },
    
    canUseSkill: function(skillKind) {
        if(!this.hasSkill(skillKind)) {
            return false;
        }
        
        var manaCost = Types.getSkillManaCost(skillKind);
        if(this.mana < manaCost) {
            return false;
        }
        
        var now = Date.now();
        if(this.skillCooldowns[skillKind] && now < this.skillCooldowns[skillKind]) {
            return false;
        }
        
        return true;
    },
    
    useSkill: function(skillKind) {
        if(!this.canUseSkill(skillKind)) {
            return false;
        }
        
        var manaCost = Types.getSkillManaCost(skillKind);
        this.mana -= manaCost;
        
        var cooldown = Types.getSkillCooldown(skillKind);
        this.skillCooldowns[skillKind] = Date.now() + cooldown;
        
        return true;
    },
    
    getSkillCooldownRemaining: function(skillKind) {
        var now = Date.now();
        if(this.skillCooldowns[skillKind] && now < this.skillCooldowns[skillKind]) {
            return this.skillCooldowns[skillKind] - now;
        }
        return 0;
    }
});